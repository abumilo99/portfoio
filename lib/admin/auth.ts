import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";

const COOKIE_NAME = "abumilo_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 12;
const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000;

type Attempt = { failures: number; firstAt: number; blockedUntil: number };

const attempts = new Map<string, Attempt>();

const digest = (value: string) => createHash("sha256").update(value).digest();

function safeEqual(a: string, b: string) {
  return timingSafeEqual(digest(a), digest(b));
}

export function adminConfigured() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  return Boolean(process.env.ADMIN_PASSWORD && secret && secret.length >= 32);
}

function secret() {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value || value.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be at least 32 characters.");
  }
  return value;
}

function signature(expires: string) {
  return createHmac("sha256", secret()).update(`admin:${expires}`).digest("base64url");
}

export async function createSession() {
  const expires = String(Date.now() + SESSION_MAX_AGE * 1000);
  const store = await cookies();
  store.set(COOKIE_NAME, `${expires}.${signature(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function destroySession() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function hasSession() {
  try {
    const value = (await cookies()).get(COOKIE_NAME)?.value;
    if (!value) return false;

    const [expires, signatureValue] = value.split(".");
    if (!expires || !signatureValue) return false;
    if (!Number.isFinite(Number(expires)) || Number(expires) < Date.now()) return false;

    return safeEqual(signatureValue, signature(expires));
  } catch {
    return false;
  }
}

export function verifyPassword(provided: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  return safeEqual(provided, expected);
}

export async function clientKey() {
  const store = await headers();
  const forwarded = store.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || store.get("x-real-ip") || "local";
  return `login:${ip}`;
}

export function rateLimit(key: string) {
  const now = Date.now();
  const attempt = attempts.get(key);

  if (!attempt) return { allowed: true as const, retryAfter: 0 };

  if (attempt.blockedUntil > now) {
    return {
      allowed: false as const,
      retryAfter: Math.ceil((attempt.blockedUntil - now) / 1000),
    };
  }

  if (now - attempt.firstAt > WINDOW_MS) {
    attempts.delete(key);
    return { allowed: true as const, retryAfter: 0 };
  }

  return { allowed: true as const, retryAfter: 0 };
}

export function recordFailure(key: string) {
  const now = Date.now();
  const attempt = attempts.get(key);

  if (!attempt || now - attempt.firstAt > WINDOW_MS) {
    attempts.set(key, { failures: 1, firstAt: now, blockedUntil: 0 });
    return;
  }

  attempt.failures += 1;
  if (attempt.failures >= MAX_FAILURES) {
    attempt.blockedUntil = now + WINDOW_MS;
  }
}

export function clearFailures(key: string) {
  attempts.delete(key);
}

export async function slowDown() {
  await new Promise((resolve) => setTimeout(resolve, 350));
}
