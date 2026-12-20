export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
  /** ISO timestamp */
  at: string;
};

export type ChatContact = {
  email?: string;
  phone?: string;
};

/** Why a conversation was flagged for Abumilo's attention. */
export type ChatReason = "handoff" | "human" | "contact" | "fallback" | "limit";

export type Conversation = {
  id: string;
  /** ISO timestamps */
  createdAt: string;
  updatedAt: string;
  /** Page path the chat started from, e.g. /services/design */
  page?: string;
  messages: ChatMessage[];
  /** True when the visitor should be routed to WhatsApp/email. */
  handoff: boolean;
  reasons: ChatReason[];
  /** Contact details the visitor chose to type into the chat. */
  contact?: ChatContact;
  /** Set once an email alert has been attempted for this conversation. */
  alertedAt?: string;
  alertStatus?: "sent" | "skipped" | "failed";
};

export type ConversationSummary = {
  id: string;
  createdAt: string;
  updatedAt: string;
  page?: string;
  preview: string;
  messageCount: number;
  handoff: boolean;
  reasons: ChatReason[];
  contact?: ChatContact;
};

export type ChatStorageMode =
  | { kind: "upstash" }
  | { kind: "local"; dir: string }
  | { kind: "unavailable"; reason: string };
