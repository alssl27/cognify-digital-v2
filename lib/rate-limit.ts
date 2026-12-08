import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";
import {
  checkProcessRateLimit,
  hashRateLimitIdentifier,
  RATE_LIMIT_MAX_REQUESTS,
  RATE_LIMIT_WINDOW_MS,
} from "@/lib/rate-limit-core";

export function requestIdentifier(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const direct = request.headers.get("x-real-ip")?.trim();
  return forwarded || direct || "unknown";
}

export async function checkEnquiryRateLimit(
  identifier: string,
  salt: string,
  supabase: SupabaseClient<Database>,
) {
  const key = hashRateLimitIdentifier(identifier, salt);
  const { data, error } = await supabase.rpc("consume_enquiry_rate_limit", {
    p_key: key,
    p_max: RATE_LIMIT_MAX_REQUESTS,
    p_window_seconds: Math.floor(RATE_LIMIT_WINDOW_MS / 1000),
  });
  const result = data?.[0];
  if (!error && result) {
    return {
      allowed: result.allowed,
      retryAfterSeconds: result.retry_after_seconds,
      source: "database" as const,
    };
  }

  // This bounded process-local fallback prevents an entirely unprotected
  // development failure mode. It is not distributed across serverless
  // instances and must not be treated as the production control.
  return {
    ...checkProcessRateLimit(identifier, Date.now(), salt),
    source: "memory" as const,
  };
}
