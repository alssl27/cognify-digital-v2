import "server-only";

import type { JwtPayload } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

function isAdminClaim(claims: JwtPayload | undefined) {
  return claims?.app_metadata?.role === "admin";
}

export async function getAdminContext() {
  const supabase = await createClient();
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims || !isAdminClaim(data.claims)) return null;
  return { supabase, claims: data.claims };
}

export async function requireAdminContext() {
  const context = await getAdminContext();
  if (!context) throw new Error("Unauthorised");
  return context;
}
