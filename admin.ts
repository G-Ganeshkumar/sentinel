import { createClient } from '@supabase/supabase-js'

/**
 * Service-role client. Server-only.
 * The waitlist table has RLS enabled with all grants revoked from anon /
 * authenticated, so writes must go through this client from server code.
 */
type WaitlistSignup = {
  id: string
  email: string
  created_at: string
  confirmation_sent_at: string | null
  source: string | null
}

type Database = {
  public: {
    Tables: {
      waitlist_signups: {
        Row: WaitlistSignup
        Insert: Partial<WaitlistSignup> & { email: string }
        Update: Partial<WaitlistSignup>
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

let cached: ReturnType<typeof createClient<Database>> | null = null

export function createAdminClient() {
  if (cached) return cached
  cached = createClient<Database>(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  )
  return cached
}
