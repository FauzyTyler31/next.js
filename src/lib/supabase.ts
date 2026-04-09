import { createClient } from "@supabase/supabase-js";

// Supabase client for general queries (uses anon key)
export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

// Supabase admin client for privileged operations (uses service role key)
// This bypasses Row Level Security — use only in server-side code
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);
