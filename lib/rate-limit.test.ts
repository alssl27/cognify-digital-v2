import { afterEach, describe, expect, it } from "vitest";
import { checkProcessRateLimit, hashRateLimitIdentifier, resetRateLimitForTests } from "./rate-limit-core";

afterEach(() => resetRateLimitForTests());

describe("enquiry rate limiting", () => {
  it("allows five attempts in a window and blocks the sixth", () => {
    const attempts = Array.from({ length: 6 }, () => checkProcessRateLimit("203.0.113.8", 1_000, "test-salt"));
    expect(attempts.slice(0, 5).every((attempt) => attempt.allowed)).toBe(true);
    expect(attempts[5]?.allowed).toBe(false);
    expect(attempts[5]?.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("stores a deterministic hash rather than a raw address", () => {
    const hashed = hashRateLimitIdentifier("203.0.113.8", "test-salt");
    expect(hashed).toHaveLength(64);
    expect(hashed).not.toContain("203.0.113.8");
  });
});
