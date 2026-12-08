import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";
import { getSupabaseSecretConfig } from "@/lib/env";

export function createAdminClient() {
  const config = getSupabaseSecretConfig();
  if (!config) return null;

  return createClient<Database>(config.url, config.secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
