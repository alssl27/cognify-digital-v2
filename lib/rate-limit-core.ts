import { createHmac, randomBytes } from "node:crypto";

type RateLimitEntry = { count: number; resetAt: number };

export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
export const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_ENTRIES = 5_000;
const testRuntimeSalt = randomBytes(32).toString("hex");
const entries = new Map<string, RateLimitEntry>();

function cleanExpired(now: number) {
  for (const [key, entry] of entries) {
    if (entry.resetAt <= now) entries.delete(key);
  }
  while (entries.size >= MAX_ENTRIES) {
    const oldest = entries.keys().next().value as string | undefined;
    if (!oldest) break;
    entries.delete(oldest);
  }
}

export function hashRateLimitIdentifier(identifier: string, salt = testRuntimeSalt) {
  return createHmac("sha256", salt).update(identifier).digest("hex");
}

export function checkProcessRateLimit(identifier: string, now = Date.now(), salt = testRuntimeSalt) {
  cleanExpired(now);
  const key = hashRateLimitIdentifier(identifier, salt);
  const current = entries.get(key);
  if (!current || current.resetAt <= now) {
    entries.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remaining: RATE_LIMIT_MAX_REQUESTS - 1, retryAfterSeconds: 0 };
  }
  current.count += 1;
  entries.delete(key);
  entries.set(key, current);
  const retryAfterSeconds = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
  return {
    allowed: current.count <= RATE_LIMIT_MAX_REQUESTS,
    remaining: Math.max(0, RATE_LIMIT_MAX_REQUESTS - current.count),
    retryAfterSeconds: current.count <= RATE_LIMIT_MAX_REQUESTS ? 0 : retryAfterSeconds,
  };
}

export function resetRateLimitForTests() {
  entries.clear();
}
