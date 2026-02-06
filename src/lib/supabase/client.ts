import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/lib/database.types";

export function createClient() {
  // During build/SSR prerender, env vars may be empty. Provide safe defaults
  // that won't throw — the client won't actually make requests during prerender.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "http://localhost:54321";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder";

  return createBrowserClient<Database>(url, key);
}
