import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { detectContact, humanRequested } from "@/lib/chat/detect";
import { sendAlertEmail, shouldAlert } from "@/lib/chat/email";
import { askAssistant } from "@/lib/chat/gemini";
import { chatReplies } from "@/lib/chat/messages";
import {
  chatStorageMode,
  consumeDailyQuota,
  consumeRateLimit,
  isConversationId,
  isExpired,
  readConversation,
  writeConversation,
} from "@/lib/chat/store";
import type { ChatReason, Conversation } from "@/lib/chat/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_MESSAGE_CHARS = 1000;
const MAX_CONVERSATION_MESSAGES = 40;
const HISTORY_MESSAGES = 16;

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const hostHeader = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
    const host = hostHeader.split(",")[0].trim();
    return Boolean(host) && originHost === host;
  } catch {
    return false;
  }
}

function clientBucket(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip")?.trim() || "unknown";
  return createHash("sha256").update(ip).digest("hex").slice(0, 20);
}

function sanitizePage(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const pathOnly = value.split(/[?#]/)[0].trim();
  return /^\/[A-Za-z0-9/_-]{0,199}$/.test(pathOnly) ? pathOnly : undefined;
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return json({ error: "forbidden", message: chatReplies.forbidden }, 403);
  }

  const mode = chatStorageMode();
  if (mode.kind === "unavailable") {
    console.error("[chat] storage unavailable:", mode.reason);
    return json({ error: "unavailable", message: chatReplies.unavailable, handoff: true }, 503);
  }

  let rate: { allowed: boolean; retryAfter: number };
  try {
    rate = await consumeRateLimit(clientBucket(request));
  } catch {
    console.error("[chat] rate limit check failed");
    return json({ error: "unavailable", message: chatReplies.unavailable, handoff: true }, 503);
  }
  if (!rate.allowed) {
    return json({ error: "rate", message: chatReplies.rate, handoff: true }, 429);
  }

  let payload: { message?: unknown; conversationId?: unknown; page?: unknown };
  try {
    payload = await request.json();
  } catch {
    return json({ error: "bad_request", message: chatReplies.badRequest }, 400);
  }
  if (!payload || typeof payload !== "object") {
    return json({ error: "bad_request", message: chatReplies.badRequest }, 400);
  }

  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  if (!message || message.length > MAX_MESSAGE_CHARS) {
    return json({ error: "invalid", message: chatReplies.invalid }, 400);
  }

  const page = sanitizePage(payload.page);
  const requestedId =
    typeof payload.conversationId === "string" && isConversationId(payload.conversationId)
      ? payload.conversationId
      : undefined;

  let existing: Conversation | null = null;
  if (requestedId) {
    try {
      existing = await readConversation(requestedId);
    } catch {
      existing = null;
    }
    if (existing && isExpired(existing.updatedAt)) existing = null;
  }

  const now = new Date().toISOString();
  const conversation: Conversation =
    existing ?? {
      id: randomUUID(),
      createdAt: now,
      updatedAt: now,
      page,
      messages: [],
      handoff: false,
      reasons: [],
    };

  if (conversation.messages.length >= MAX_CONVERSATION_MESSAGES) {
    return json({ conversationId: conversation.id, reply: chatReplies.tooLong, handoff: true });
  }

  const addReason = (reason: ChatReason) => {
    if (!conversation.reasons.includes(reason)) conversation.reasons.push(reason);
  };

  conversation.page = page ?? conversation.page;
  conversation.messages.push({ role: "user", content: message, at: now });
  conversation.updatedAt = now;

  const contact = detectContact(message);
  if (contact) {
    conversation.contact = { ...(conversation.contact ?? {}), ...contact };
    addReason("contact");
    conversation.handoff = true;
  }
  if (humanRequested(message)) {
    addReason("human");
    conversation.handoff = true;
  }

  let quotaAllowed = true;
  try {
    quotaAllowed = (await consumeDailyQuota()).allowed;
  } catch {
    console.error("[chat] quota check failed");
    return json({ error: "unavailable", message: chatReplies.unavailable, handoff: true }, 503);
  }

  let reply: string;
  let modelFailed = false;

  if (!quotaAllowed) {
    reply = chatReplies.quota;
    addReason("limit");
    conversation.handoff = true;
  } else {
    try {
      await writeConversation(conversation);
    } catch {
      console.error("[chat] could not save conversation");
      return json({ error: "unavailable", message: chatReplies.unavailable, handoff: true }, 503);
    }

    const result = await askAssistant(conversation.messages.slice(-HISTORY_MESSAGES));
    if (result.ok) {
      reply = result.text;
      if (result.handoff) {
        addReason("handoff");
        conversation.handoff = true;
      }
    } else {
      console.error(`[chat] assistant failed: ${result.reason}`);
      reply = chatReplies.modelDown;
      modelFailed = true;
      addReason("fallback");
      conversation.handoff = true;
    }
  }

  const assistantAt = new Date().toISOString();
  conversation.messages.push({ role: "assistant", content: reply, at: assistantAt });
  conversation.updatedAt = assistantAt;
  if (modelFailed) conversation.handoff = true;

  try {
    await writeConversation(conversation);
  } catch {
    console.error("[chat] could not save assistant reply");
  }

  if (!conversation.alertedAt && shouldAlert(conversation.reasons)) {
    const status = await sendAlertEmail(conversation);
    conversation.alertedAt = new Date().toISOString();
    conversation.alertStatus = status;
    await writeConversation(conversation).catch(() => undefined);
  }

  return json({ conversationId: conversation.id, reply, handoff: conversation.handoff });
}
