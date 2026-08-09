import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase client (anonymous role). The anon key and URL are public client
 * config; all sensitive data is protected server-side by RLS (see
 * supabase/migrations). Returns null when unconfigured so the app can fall
 * back to fixtures in development.
 */
export function createSupabaseClient(): SupabaseClient | null {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  if (!url || !anon) return null;
  return createClient(url, anon);
}
