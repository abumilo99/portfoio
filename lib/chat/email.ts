import { site } from "@/lib/content/site";
import type { ChatReason, Conversation } from "./types";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const EMAIL_TIMEOUT_MS = 8000;

const ALERT_REASONS: readonly ChatReason[] = ["handoff", "human", "contact"];

export function shouldAlert(reasons: ChatReason[]) {
  return reasons.some((reason) => ALERT_REASONS.includes(reason));
}

export function alertsConfigured() {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CHAT_ALERT_FROM?.trim() &&
      process.env.CHAT_ALERT_TO?.trim(),
  );
}

const REASON_LABELS: Record<ChatReason, string> = {
  handoff: "assistant handed off",
  human: "visitor asked for a human",
  contact: "contact details shared",
  fallback: "assistant unavailable",
  limit: "daily chat limit reached",
};

function formatTime(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
    timeZoneName: "short",
  }).format(date);
}

function flags(conversation: Conversation) {
  return conversation.reasons.map((reason) => REASON_LABELS[reason] ?? reason);
}

export function buildAlertEmail(conversation: Conversation) {
  const reasonText = flags(conversation).join("; ") || "visitor needs a reply";
  const contact = conversation.contact;
  const contactLine = contact
    ? [contact.email, contact.phone].filter(Boolean).join(" · ")
    : "None shared in the chat";

  const lines: string[] = [
    "New conversation on the website chat.",
    "",
    `Time: ${formatTime(conversation.updatedAt)}`,
    `Started on: ${conversation.page ?? "unknown page"}`,
    `Why you are being alerted: ${reasonText}`,
    `Contact details shared: ${contactLine}`,
    "",
    "Transcript:",
    "",
  ];

  for (const message of conversation.messages) {
    const speaker = message.role === "user" ? "Visitor" : "AI assistant";
    lines.push(`[${speaker} — ${formatTime(message.at)}]`);
    lines.push(message.content);
    lines.push("");
  }

  lines.push("Read and reply in admin:");
  lines.push(`${site.url}/admin/conversations/${conversation.id}`);

  return {
    subject: `Website chat — ${conversation.reasons.includes("contact") ? "contact details shared" : conversation.reasons.includes("human") ? "visitor asked for you" : "visitor needs a reply"}`,
    text: lines.join("\n"),
  };
}

type SendResult = "sent" | "skipped" | "failed";

export async function sendAlertEmail(conversation: Conversation): Promise<SendResult> {
  if (!alertsConfigured()) return "skipped";

  const apiKey = process.env.RESEND_API_KEY!.trim();
  const from = process.env.CHAT_ALERT_FROM!.trim();
  const to = process.env
    .CHAT_ALERT_TO!.split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  if (to.length === 0) return "skipped";

  const { subject, text } = buildAlertEmail(conversation);

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, subject, text }),
      signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error(`[chat] resend http ${response.status}`);
      return "failed";
    }
    return "sent";
  } catch {
    console.error("[chat] resend request failed");
    return "failed";
  }
}
