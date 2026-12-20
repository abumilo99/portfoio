/**
 * Visitor-facing replies used when the assistant cannot answer:
 * quota reached, model unreachable, storage unavailable or chat too long.
 * Every one routes the visitor to WhatsApp or email instead of leaving a dead end.
 */
export const chatReplies = {
  unavailable:
    "The assistant isn't available right now. Please contact Abumilo directly on WhatsApp or by email — he'll reply personally.",
  modelDown:
    "Sorry — I can't answer that reliably right now. Please continue with Abumilo on WhatsApp or by email and he'll reply personally.",
  quota:
    "The assistant has reached its limit for today. Please contact Abumilo directly on WhatsApp or by email — he'll be glad to help.",
  tooLong:
    "This chat has reached its length limit. Please continue the conversation with Abumilo on WhatsApp or by email.",
  rate:
    "You're sending messages very quickly. Please wait a few minutes, or contact Abumilo directly on WhatsApp or by email.",
  invalid: "Please enter a message of up to 1000 characters.",
  badRequest: "That message could not be read. Please try again.",
  forbidden: "This request was not accepted.",
} as const;
