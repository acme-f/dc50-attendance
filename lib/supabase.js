import { createClient } from '@supabase/supabase-js';

// Server-side client (uses the SERVICE ROLE key so it can read/write freely).
// This file is only ever imported inside pages/api/* (server code), never in
// browser-side React components, so the service key stays secret.
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);
