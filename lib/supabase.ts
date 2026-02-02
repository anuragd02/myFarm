import { createClient } from "@supabase/supabase-js"

// Prefer explicit env var names but allow common fallbacks
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  ""

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing Supabase environment variables. Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY are set."
  )
}

// createClient is safe to call from client-side code (our hooks/components).
// Keep the client simple so it works in browser-rendered components.
export const supabase = createClient(supabaseUrl, supabaseKey, {
    realtime: {
        params: {
            eventsPerSecond: 10
        }
    }
})

export type SensorData = {
  id: number
  created_at: string
  temperature: number | null
  humidity: number | null
  rainfall: number | null
}