import { createClient as createSupabaseClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const isConfigured = () => {
  return (
    supabaseUrl && 
    supabaseAnonKey && 
    supabaseUrl !== 'your_supabase_project_url' &&
    supabaseAnonKey !== 'your_supabase_anon_key' &&
    supabaseUrl.startsWith('http')
  )
}

// Server-side singleton
let serverSupabaseInstance: SupabaseClient | null = null

export const createServerClient = () => {
  if (serverSupabaseInstance) {
    return serverSupabaseInstance
  }

  if (!isConfigured()) {
    console.error('❌ Supabase is not configured on server!')
    serverSupabaseInstance = createSupabaseClient(
      'https://example.supabase.co',
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4YW1wbGUiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY0MTc2OTIwMCwiZXhwIjoxOTU3MzQ1MjAwfQ.dc_X5iR_VP_qT0zsiyj_I_OZ2T9FtRU2BBNWN8Bu4GE'
    )
    return serverSupabaseInstance
  }
  
  serverSupabaseInstance = createSupabaseClient(supabaseUrl!, supabaseAnonKey!, {
    auth: {
      persistSession: false, // Server doesn't need session persistence
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  })
  
  return serverSupabaseInstance
}
