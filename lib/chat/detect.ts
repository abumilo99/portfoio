import type { ChatContact } from "./types";

const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

/** Finds contact details a visitor chose to type into the chat. */
export function detectContact(text: string): ChatContact | undefined {
  const emails = text.match(EMAIL_PATTERN) ?? [];
  const withoutEmails = text.replace(EMAIL_PATTERN, " ");

  let phone: string | undefined;
  const candidates = withoutEmails.match(/\+?\(?\d[\d\s().-]{5,}\d/g) ?? [];
  for (const candidate of candidates) {
    const trimmed = candidate.trim();
    const digits = trimmed.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) continue;
    const hasPlus = trimmed.startsWith("+");
    if (!hasPlus && digits.length < 10) continue;
    phone = trimmed;
    break;
  }

  const email = emails[0]?.replace(/[.,;:]+$/, "");
  if (!email && !phone) return undefined;
  return {
    ...(email ? { email } : {}),
    ...(phone ? { phone } : {}),
  };
}

const HUMAN_REQUEST_PATTERN =
  /\b(?:speak|talk|chat)\s+(?:to|with)\s+(?:a\s+|the\s+|an\s+)?(?:human|real\s+person|person|someone|abumilo|you\s+personally)\b|\b(?:real|actual|live)\s+human\b|\bhuman\s+(?:being|agent|representative)\b|\b(?:want|need)\s+(?:a\s+|to\s+speak\s+to\s+a\s+)?human\b|\bcall\s+me\b|\bphone\s+me\b/i;

/** Strong, explicit requests to reach a person rather than the assistant. */
export function humanRequested(text: string) {
  return HUMAN_REQUEST_PATTERN.test(text);
}
