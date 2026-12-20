import { promises as fs } from "node:fs";
import path from "node:path";
import type {
  ChatContact,
  ChatMessage,
  ChatReason,
  ChatStorageMode,
  Conversation,
  ConversationSummary,
} from "./types";

const CHATS_DIR = path.join(process.cwd(), "data", "chats");
const UPSTASH_TIMEOUT_MS = 8000;
const RATE_WINDOW_SECONDS = 600;

const CONVERSATION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function isConversationId(value: string) {
  return CONVERSATION_ID.test(value);
}

function positiveInt(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}

export function chatLimits() {
  return {
    dailyLimit: positiveInt(process.env.CHAT_DAILY_LIMIT, 100),
    rateLimit: positiveInt(process.env.CHAT_RATE_LIMIT, 12),
    retentionDays: positiveInt(process.env.CHAT_RETENTION_DAYS, 30),
  };
}

export function isExpired(iso: string) {
  const time = Date.parse(iso);
  if (!Number.isFinite(time)) return true;
  return Date.now() - time > chatLimits().retentionDays * 86_400_000;
}

function upstashConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  return url && token ? { url, token } : null;
}

export function chatStorageMode(): ChatStorageMode {
  if (upstashConfig()) return { kind: "upstash" };
  if (process.env.VERCEL) {
    return {
      kind: "unavailable",
      reason:
        "Upstash Redis is not configured, and Vercel's filesystem is read-only. Add UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.",
    };
  }
  return { kind: "local", dir: CHATS_DIR };
}

/* -------------------------------------------------------------------------- */
/* Upstash REST helpers                                                        */
/* -------------------------------------------------------------------------- */

type UpstashReply = { result?: unknown; error?: string };

async function upstashFetch(pathname: string, init: RequestInit) {
  const config = upstashConfig();
  if (!config) throw new Error("Upstash is not configured.");
  const res = await fetch(`${config.url}${pathname}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    signal: AbortSignal.timeout(UPSTASH_TIMEOUT_MS),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Upstash HTTP ${res.status}`);
  return res.json();
}

async function upstashCommand<T = unknown>(command: (string | number)[]): Promise<T> {
  const data = (await upstashFetch("", { method: "POST", body: JSON.stringify(command) })) as UpstashReply;
  if (data.error) throw new Error(`Upstash error: ${data.error}`);
  return data.result as T;
}

async function upstashPipeline<T = unknown>(commands: (string | number)[][]): Promise<T[]> {
  const data = (await upstashFetch("/pipeline", { method: "POST", body: JSON.stringify(commands) })) as UpstashReply[];
  if (!Array.isArray(data)) throw new Error("Upstash returned an unexpected response.");
  return data.map((item) => {
    if (item.error) throw new Error(`Upstash error: ${item.error}`);
    return item.result as T;
  });
}

/* -------------------------------------------------------------------------- */
/* Local filesystem helpers                                                    */
/* -------------------------------------------------------------------------- */

async function ensureDirectory() {
  await fs.mkdir(CHATS_DIR, { recursive: true });
}

function conversationPath(id: string) {
  if (!isConversationId(id)) throw new Error("Invalid conversation id.");
  return path.join(CHATS_DIR, `${id}.json`);
}

function parseConversation(raw: unknown): Conversation | null {
  if (typeof raw !== "string") return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") return null;
  const value = parsed as Partial<Conversation>;
  if (typeof value.id !== "string" || !isConversationId(value.id)) return null;
  if (!Array.isArray(value.messages)) return null;
  const messages: ChatMessage[] = value.messages
    .filter(
      (message): message is ChatMessage =>
        Boolean(message) &&
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string" &&
        typeof message.at === "string",
    )
    .map((message) => ({ role: message.role, content: message.content, at: message.at }));
  return {
    id: value.id,
    createdAt: typeof value.createdAt === "string" ? value.createdAt : new Date(0).toISOString(),
    updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : new Date(0).toISOString(),
    page: typeof value.page === "string" ? value.page : undefined,
    messages,
    handoff: value.handoff === true,
    reasons: Array.isArray(value.reasons) ? (value.reasons as ChatReason[]) : [],
    contact: value.contact && typeof value.contact === "object" ? (value.contact as ChatContact) : undefined,
    alertedAt: typeof value.alertedAt === "string" ? value.alertedAt : undefined,
    alertStatus:
      value.alertStatus === "sent" || value.alertStatus === "skipped" || value.alertStatus === "failed"
        ? value.alertStatus
        : undefined,
  };
}

async function readLocal(id: string): Promise<Conversation | null> {
  try {
    const raw = await fs.readFile(conversationPath(id), "utf8");
    return parseConversation(raw);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    if (error instanceof Error && error.message === "Invalid conversation id.") return null;
    throw error;
  }
}

async function listLocal(): Promise<Conversation[]> {
  await ensureDirectory();
  const files = (await fs.readdir(CHATS_DIR)).filter((name) => name.endsWith(".json"));
  const cutoff = Date.now() - chatLimits().retentionDays * 86_400_000;
  const conversations: Conversation[] = [];

  for (const name of files) {
    const id = name.slice(0, -5);
    if (!isConversationId(id)) continue;
    const conversation = await readLocal(id).catch(() => null);
    if (!conversation) continue;
    const updated = Date.parse(conversation.updatedAt);
    if (!Number.isFinite(updated) || updated < cutoff) {
      await fs.unlink(conversationPath(id)).catch(() => undefined);
      continue;
    }
    conversations.push(conversation);
  }

  return conversations.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

/* -------------------------------------------------------------------------- */
/* Conversations                                                               */
/* -------------------------------------------------------------------------- */

const conversationKey = (id: string) => `chat:conv:${id}`;
const INDEX_KEY = "chat:index";

export async function readConversation(id: string): Promise<Conversation | null> {
  if (!isConversationId(id)) return null;
  const mode = chatStorageMode();
  if (mode.kind === "unavailable") throw new Error(mode.reason);
  if (mode.kind === "local") return readLocal(id);
  const raw = await upstashCommand<string | null>(["GET", conversationKey(id)]);
  return parseConversation(raw);
}

export async function writeConversation(conversation: Conversation): Promise<void> {
  const mode = chatStorageMode();
  if (mode.kind === "unavailable") throw new Error(mode.reason);
  if (mode.kind === "local") {
    await ensureDirectory();
    await fs.writeFile(conversationPath(conversation.id), JSON.stringify(conversation, null, 2), "utf8");
    return;
  }
  const ttl = chatLimits().retentionDays * 86_400 + 86_400;
  const score = Date.parse(conversation.updatedAt) || Date.now();
  await upstashPipeline([
    ["SET", conversationKey(conversation.id), JSON.stringify(conversation), "EX", String(ttl)],
    ["ZADD", INDEX_KEY, String(score), conversation.id],
  ]);
}

function summarize(conversation: Conversation): ConversationSummary {
  const firstUser = conversation.messages.find((message) => message.role === "user");
  const preview = (firstUser?.content ?? conversation.messages[0]?.content ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
  return {
    id: conversation.id,
    createdAt: conversation.createdAt,
    updatedAt: conversation.updatedAt,
    page: conversation.page,
    preview,
    messageCount: conversation.messages.length,
    handoff: conversation.handoff,
    reasons: conversation.reasons,
    contact: conversation.contact,
  };
}

export async function listConversations(limit = 100): Promise<ConversationSummary[]> {
  const mode = chatStorageMode();
  if (mode.kind === "unavailable") return [];

  if (mode.kind === "local") {
    return (await listLocal()).slice(0, limit).map(summarize);
  }

  const cutoff = Date.now() - chatLimits().retentionDays * 86_400_000;
  const entries = await upstashCommand<string[]>([
    "ZREVRANGE",
    INDEX_KEY,
    0,
    Math.max(limit - 1, 0),
    "WITHSCORES",
  ]);
  if (!Array.isArray(entries) || entries.length === 0) return [];

  const ids: string[] = [];
  for (let index = 0; index < entries.length; index += 2) {
    const id = entries[index];
    const score = Number(entries[index + 1]);
    if (!isConversationId(id)) continue;
    if (Number.isFinite(score) && score < cutoff) continue;
    ids.push(id);
  }
  if (ids.length === 0) return [];

  const rawList = await upstashCommand<(string | null)[]>(["MGET", ...ids.map(conversationKey)]);
  const summaries: ConversationSummary[] = [];
  for (const raw of rawList ?? []) {
    const conversation = parseConversation(raw);
    if (!conversation) continue;
    if (Date.parse(conversation.updatedAt) < cutoff) continue;
    summaries.push(summarize(conversation));
  }

  // Best-effort cleanup of expired index entries.
  upstashCommand(["ZREMRANGEBYSCORE", INDEX_KEY, "-inf", String(cutoff - 1)]).catch(() => undefined);

  return summaries.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

export async function deleteConversation(id: string): Promise<boolean> {
  if (!isConversationId(id)) return false;
  const mode = chatStorageMode();
  if (mode.kind === "unavailable") throw new Error(mode.reason);
  if (mode.kind === "local") {
    try {
      await fs.unlink(conversationPath(id));
      return true;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
      throw error;
    }
  }
  const [removed] = await upstashPipeline<number>([
    ["DEL", conversationKey(id)],
    ["ZREM", INDEX_KEY, id],
  ]);
  return Number(removed) > 0;
}

/* -------------------------------------------------------------------------- */
/* Rate limit and daily quota                                                  */
/* -------------------------------------------------------------------------- */

type RateWindow = { count: number; window: number };
const localRate = new Map<string, RateWindow>();

export async function consumeRateLimit(bucket: string): Promise<{ allowed: boolean; retryAfter: number }> {
  const limit = chatLimits().rateLimit;
  const now = Date.now();
  const windowId = Math.floor(now / (RATE_WINDOW_SECONDS * 1000));
  const retryAfter = Math.max(
    1,
    Math.ceil(((windowId + 1) * RATE_WINDOW_SECONDS * 1000 - now) / 1000),
  );
  const mode = chatStorageMode();
  if (mode.kind === "unavailable") throw new Error(mode.reason);

  if (mode.kind === "local") {
    if (localRate.size > 5000) localRate.clear();
    const current = localRate.get(bucket);
    const next = !current || current.window !== windowId ? 1 : current.count + 1;
    localRate.set(bucket, { count: next, window: windowId });
    return { allowed: next <= limit, retryAfter };
  }

  const key = `chat:rate:${bucket}:${windowId}`;
  const [count] = await upstashPipeline<number>([
    ["INCR", key],
    ["EXPIRE", key, String(RATE_WINDOW_SECONDS * 2)],
  ]);
  return { allowed: Number(count) <= limit, retryAfter };
}

export async function consumeDailyQuota(): Promise<{ allowed: boolean; count: number; limit: number }> {
  const limit = chatLimits().dailyLimit;
  const day = new Date().toISOString().slice(0, 10);
  const mode = chatStorageMode();
  if (mode.kind === "unavailable") throw new Error(mode.reason);

  if (mode.kind === "local") {
    await ensureDirectory();
    const files = (await fs.readdir(CHATS_DIR)).filter((name) => name.endsWith(".json"));
    let used = 0;
    for (const name of files) {
      const conversation = await readLocal(name.slice(0, -5)).catch(() => null);
      if (!conversation) continue;
      used += conversation.messages.filter(
        (message) => message.role === "user" && message.at.startsWith(day),
      ).length;
    }
    const count = used + 1;
    return { allowed: count <= limit, count, limit };
  }

  const key = `chat:daily:${day}`;
  const [count] = await upstashPipeline<number>([
    ["INCR", key],
    ["EXPIRE", key, "172800"],
  ]);
  const used = Number(count);
  return { allowed: used <= limit, count: used, limit };
}
