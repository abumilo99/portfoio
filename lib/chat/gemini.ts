import { buildSystemPrompt } from "./knowledge";
import type { ChatMessage } from "./types";

export type AssistantResult =
  | { ok: true; text: string; handoff: boolean }
  | { ok: false; reason: string };

const API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";
const REQUEST_TIMEOUT_MS = 20_000;
const MAX_INPUT_CHARS = 1000;
const MAX_OUTPUT_CHARS = 4000;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Converts stored messages into Gemini `contents`. Consecutive messages from
 * the same role are merged, and the history never starts with a model turn.
 */
function toContents(messages: ChatMessage[]) {
  const contents: { role: "user" | "model"; parts: { text: string }[] }[] = [];
  for (const message of messages) {
    const text = message.content.slice(0, MAX_INPUT_CHARS).trim();
    if (!text) continue;
    const role = message.role === "user" ? "user" : "model";
    const last = contents[contents.length - 1];
    if (last && last.role === role) {
      last.parts[0].text += `\n\n${text}`;
    } else {
      contents.push({ role, parts: [{ text }] });
    }
  }
  while (contents.length > 0 && contents[0].role === "model") contents.shift();
  return contents;
}

/**
 * Calls Google Gemini's generateContent endpoint with the approved knowledge
 * as system instruction. The visitor's conversation is the only input besides
 * the site copy — the model has no tools and no access to secrets.
 */
export async function askAssistant(messages: ChatMessage[]): Promise<AssistantResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return { ok: false, reason: "not_configured" };

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
  const contents = toContents(messages);
  if (contents.length === 0) return { ok: false, reason: "empty" };

  const generationConfig: Record<string, unknown> = {
    temperature: 0.25,
    maxOutputTokens: 800,
    topP: 0.9,
  };
  if (model.startsWith("gemini-3")) {
    generationConfig.thinkingConfig = { thinkingLevel: "low" };
  }

  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
    contents,
    generationConfig,
  });

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(`${API_BASE}/${encodeURIComponent(model)}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        cache: "no-store",
      });

      if (!response.ok) {
        if (attempt === 0 && (response.status === 429 || response.status >= 500)) {
          await sleep(700);
          continue;
        }
        return { ok: false, reason: `http_${response.status}` };
      }

      const data = (await response.json()) as {
        candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
      };
      const parts = data.candidates?.[0]?.content?.parts ?? [];
      const raw = parts
        .filter((part) => typeof part.text === "string" && part.thought !== true)
        .map((part) => part.text as string)
        .join("")
        .trim();

      if (!raw) return { ok: false, reason: "empty_reply" };

      const handoff = /\[\[HANDOFF\]\]/i.test(raw);
      const text = raw.replace(/\[\[HANDOFF\]\]/gi, "").trim();
      if (!text) return { ok: false, reason: "empty_reply" };

      return { ok: true, text: text.slice(0, MAX_OUTPUT_CHARS), handoff };
    } catch {
      if (attempt === 0) {
        await sleep(700);
        continue;
      }
      return { ok: false, reason: "network" };
    }
  }

  return { ok: false, reason: "network" };
}
