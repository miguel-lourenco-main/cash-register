import { createClient } from "@supabase/supabase-js"
import type { Database } from "./database.types"
import { LOCAL_SUPABASE_ANON_KEY, LOCAL_SUPABASE_URLS } from "./local-supabase"

// Uses the public env vars when set; otherwise connects to the local Supabase stack.
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? LOCAL_SUPABASE_URLS.api
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? LOCAL_SUPABASE_ANON_KEY

export const supabase = createClient<Database>(supabaseUrl, supabaseKey)

// Row, insert and update shapes for a public table, derived from the generated database types.
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"]
export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"]
export type TablesUpdate<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"]
