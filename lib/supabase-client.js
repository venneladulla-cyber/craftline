import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  // Doesn't crash the app — auth-context.js checks isSupabaseConfigured
  // and shows a clear message instead of a broken screen.
  console.warn(
    "[Supabase] NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are not set. " +
      "Copy .env.local.example to .env.local and fill in your project's values."
  );
}

export const isSupabaseConfigured = Boolean(url && anonKey);

// Falls back to a syntactically valid placeholder URL so createClient()
// doesn't throw at import time when env vars are missing — every actual
// call still fails gracefully via isSupabaseConfigured checks in auth-context.js.
export const supabase = createClient(url || "https://placeholder.supabase.co", anonKey || "placeholder-anon-key");
