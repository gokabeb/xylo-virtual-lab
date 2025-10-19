import { createClient } from './supabase'

export async function debugSupabaseConnection() {
  const supabase = createClient()
  
  console.log('🔍 Debugging Supabase Connection...')
  
  // Test basic connection
  try {
    const { data, error } = await supabase.from('profiles').select('count').limit(1)
    if (error) {
      console.error('❌ Database connection failed:', error)
      return false
    } else {
      console.log('✅ Database connection successful')
    }
  } catch (err) {
    console.error('❌ Database connection error:', err)
    return false
  }

  // Test authentication
  try {
    const { data: { session } } = await supabase.auth.getSession()
    if (session) {
      console.log('✅ User authenticated:', session.user.email)
      return true
    } else {
      console.log('ℹ️ No user session found')
      return false
    }
  } catch (err) {
    console.error('❌ Authentication check failed:', err)
    return false
  }
}

export async function debugUserProfile(userId: string) {
  const supabase = createClient()
  
  console.log('🔍 Debugging User Profile for:', userId)
  
  try {
    // Check if profile exists
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (profileError) {
      console.error('❌ Profile fetch error:', profileError)
      return null
    }

    console.log('✅ Profile found:', profile)
    return profile
  } catch (err) {
    console.error('❌ Profile debug error:', err)
    return null
  }
}

export async function debugUserProjects(userId: string) {
  const supabase = createClient()
  
  console.log('🔍 Debugging User Projects for:', userId)
  
  try {
    const { data: projects, error: projectsError } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (projectsError) {
      console.error('❌ Projects fetch error:', projectsError)
      return []
    }

    console.log('✅ Projects found:', projects.length, 'projects')
    return projects
  } catch (err) {
    console.error('❌ Projects debug error:', err)
    return []
  }
}

