import type { ChatReason } from "./types";

export const CHAT_REASON_LABELS: Record<ChatReason, string> = {
  handoff: "Handed off",
  human: "Human requested",
  contact: "Contact shared",
  fallback: "Assistant unavailable",
  limit: "Daily limit reached",
};

export function formatChatTime(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Unknown time";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
    timeZoneName: "short",
  }).format(date);
}
