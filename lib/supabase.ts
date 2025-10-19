import { createClient as createSupabaseClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Check if credentials are properly configured
const isConfigured = () => {
  return (
    supabaseUrl && 
    supabaseAnonKey && 
    supabaseUrl !== 'your_supabase_project_url' &&
    supabaseAnonKey !== 'your_supabase_anon_key' &&
    supabaseUrl.startsWith('http')
  )
}

// Singleton instance to avoid multiple clients
let supabaseInstance: SupabaseClient | null = null

export const createClient = () => {
  // Return existing instance if available
  if (supabaseInstance) {
    return supabaseInstance
  }

  if (!isConfigured()) {
    console.error('❌ Supabase is not configured!')
    console.error('Please update your .env.local file with real Supabase credentials.')
    console.error('Current values:', {
      url: supabaseUrl || 'missing',
      key: supabaseAnonKey ? 'set (but may be placeholder)' : 'missing'
    })
    console.error('📖 See SETUP_INSTRUCTIONS.md for help')
    
    // Return a minimal mock client to prevent crashes
    supabaseInstance = createSupabaseClient(
      'https://example.supabase.co',
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4YW1wbGUiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY0MTc2OTIwMCwiZXhwIjoxOTU3MzQ1MjAwfQ.dc_X5iR_VP_qT0zsiyj_I_OZ2T9FtRU2BBNWN8Bu4GE'
    )
    return supabaseInstance
  }
  
  // Create and cache the client instance
  supabaseInstance = createSupabaseClient(supabaseUrl!, supabaseAnonKey!, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage: typeof window !== 'undefined' ? window.localStorage : undefined,
      storageKey: 'xylo-auth-token',
    },
  })
  
  return supabaseInstance
}

// Export helper to check if Supabase is configured
export const isSupabaseConfigured = isConfigured

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          code: string | null
          circuit_data: any | null
          project_type: 'arduino' | 'circuit' | 'lesson'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          code?: string | null
          circuit_data?: any | null
          project_type?: 'arduino' | 'circuit' | 'lesson'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          code?: string | null
          circuit_data?: any | null
          project_type?: 'arduino' | 'circuit' | 'lesson'
          created_at?: string
          updated_at?: string
        }
      }
      lesson_progress: {
        Row: {
          id: string
          user_id: string
          lesson_id: string
          completed: boolean
          score: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          lesson_id: string
          completed?: boolean
          score?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          lesson_id?: string
          completed?: boolean
          score?: number | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
