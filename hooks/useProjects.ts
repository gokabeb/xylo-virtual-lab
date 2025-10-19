"use client"
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase'
import { useUser } from '@/contexts/UserContext'
import { toast } from 'sonner'

export interface Project {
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

export interface CreateProjectData {
  name: string
  description?: string
  code?: string
  circuit_data?: any
  project_type?: 'arduino' | 'circuit' | 'lesson'
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useUser()
  const supabase = createClient()

  useEffect(() => {
    if (user) {
      fetchProjects()
    } else {
      setProjects([])
      setLoading(false)
    }
  }, [user])

  const fetchProjects = async () => {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching projects:', error)
        toast.error('Failed to load projects')
      } else {
        setProjects(data || [])
      }
    } catch (error) {
      console.error('Error in fetchProjects:', error)
      toast.error('Failed to load projects')
    } finally {
      setLoading(false)
    }
  }

  const createProject = async (projectData: CreateProjectData) => {
    if (!user) {
      toast.error('Please sign in to save projects')
      return null
    }

    try {
      const { data, error } = await supabase
        .from('projects')
        .insert({
          user_id: user.id,
          ...projectData,
        })
        .select()
        .single()

      if (error) {
        console.error('Error creating project:', error)
        toast.error('Failed to save project')
        return null
      }

      setProjects(prev => [data, ...prev])
      toast.success('Project saved successfully!')
      return data
    } catch (error) {
      console.error('Error in createProject:', error)
      toast.error('Failed to save project')
      return null
    }
  }

  const updateProject = async (id: string, updates: Partial<CreateProjectData>) => {
    if (!user) return null

    try {
      const { data, error } = await supabase
        .from('projects')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single()

      if (error) {
        console.error('Error updating project:', error)
        toast.error('Failed to update project')
        return null
      }

      setProjects(prev => prev.map(p => p.id === id ? data : p))
      toast.success('Project updated successfully!')
      return data
    } catch (error) {
      console.error('Error in updateProject:', error)
      toast.error('Failed to update project')
      return null
    }
  }

  const deleteProject = async (id: string) => {
    if (!user) return

    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id)

      if (error) {
        console.error('Error deleting project:', error)
        toast.error('Failed to delete project')
        return
      }

      setProjects(prev => prev.filter(p => p.id !== id))
      toast.success('Project deleted successfully!')
    } catch (error) {
      console.error('Error in deleteProject:', error)
      toast.error('Failed to delete project')
    }
  }

  return {
    projects,
    loading,
    createProject,
    updateProject,
    deleteProject,
    refreshProjects: fetchProjects
  }
}
