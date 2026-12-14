import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** Supabase client using the service role key — server-side only. */
export function createServiceClient(): SupabaseClient {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase service environment is not configured.");
  }
  return createClient(url, key, { auth: { persistSession: false } });
}

/** Supabase client using the anon key — for auth flows, server-side only. */
export function createAuthClient(): SupabaseClient {
  const url = process.env.SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error("Supabase auth environment is not configured.");
  }
  return createClient(url, key, { auth: { persistSession: false } });
}

export const ADMIN_ROLE = "admin";

export function isAdmin(appMetadata: Record<string, unknown> | undefined): boolean {
  return appMetadata?.app_role === ADMIN_ROLE;
}
