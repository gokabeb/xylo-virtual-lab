"use client"
import { useState } from "react"
import { Settings, User, Mail, Calendar, Edit3, Save, X, Code, Clock, Trash2 } from "lucide-react"
import { PremiumCard } from "@/components/premium-card"
import { PageLayout } from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useUser } from "@/contexts/UserContext"
import { useProjects } from "@/hooks/useProjects"
import { debugSupabaseConnection, debugUserProfile, debugUserProjects } from "@/lib/debug-supabase"
import { toast } from "sonner"

export default function ProfilePage() {
  const { user, profile, updateProfile, loading } = useUser()
  const { projects, deleteProject, loading: projectsLoading } = useProjects()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || '',
  })

  // Calculate learning stats
  const totalHours = projects.length * 0.5 // Estimate 30 min per project
  const formattedHours = totalHours.toFixed(1)

  const handleSave = async () => {
    try {
      await updateProfile(formData)
      setIsEditing(false)
      toast.success("Profile updated successfully!")
    } catch (error) {
      toast.error("Failed to update profile. Please try again.")
    }
  }

  const handleCancel = () => {
    setFormData({
      full_name: profile?.full_name || '',
    })
    setIsEditing(false)
  }

  // Debug function for troubleshooting
  const runDebugChecks = async () => {
    console.log('🔍 Running debug checks...')
    await debugSupabaseConnection()
    if (user) {
      await debugUserProfile(user.id)
      await debugUserProjects(user.id)
    }
  }

  if (loading) {
    return (
      <PageLayout>
        <div className="max-w-4xl mx-auto">
          <PremiumCard className="p-8 mb-12" glow>
            <div className="animate-pulse">
              <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2 mx-auto"></div>
            </div>
          </PremiumCard>
        </div>
      </PageLayout>
    )
  }

  if (!user) {
    return (
      <PageLayout>
        <div className="max-w-4xl mx-auto">
          <PremiumCard className="p-8 text-center" glow>
            <div className="w-16 h-16 mx-auto mb-6 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-slate-400" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Please Sign In
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
              You need to be signed in to view your profile.
            </p>
            <Button 
              onClick={() => window.location.href = '/'}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
            >
              Go to Home
            </Button>
          </PremiumCard>
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout>
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <PremiumCard className="p-8 mb-12" glow>
          <div className="flex items-start space-x-6">
            <Avatar className="h-24 w-24 shadow-2xl">
              <AvatarImage src={profile?.avatar_url || ''} alt="Profile" />
              <AvatarFallback className="text-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                {profile?.full_name?.charAt(0) || user.email?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
                  {profile?.full_name || 'User'}
                </h1>
                <div className="flex space-x-2">
                  <Button
                    onClick={runDebugChecks}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                  >
                    Debug
                  </Button>
                  <Button
                    onClick={() => setIsEditing(!isEditing)}
                    variant="outline"
                    className="backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 border-white/10 dark:border-slate-700/10 hover:bg-white/80 dark:hover:bg-slate-800/80"
                  >
                    {isEditing ? <X className="mr-2 h-4 w-4" /> : <Edit3 className="mr-2 h-4 w-4" />}
                    {isEditing ? 'Cancel' : 'Edit Profile'}
                  </Button>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-slate-400" />
                  <span className="text-slate-600 dark:text-slate-400">{user.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-slate-400" />
                  <span className="text-slate-600 dark:text-slate-400">
                    Member since {new Date(profile?.created_at || user.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {isEditing && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="full_name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Full Name
                    </Label>
                    <Input
                      id="full_name"
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      className="mt-1"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="flex space-x-3">
                    <Button onClick={handleSave} className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white">
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </Button>
                    <Button onClick={handleCancel} variant="outline">
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </PremiumCard>

        {/* User Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <PremiumCard className="p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">{projects.length}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Projects Created</div>
          </PremiumCard>
          <PremiumCard className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">{Math.min(projects.length, 6)}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Lessons Explored</div>
          </PremiumCard>
          <PremiumCard className="p-6 text-center">
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">{formattedHours}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Hours Coding</div>
          </PremiumCard>
        </div>

        {/* User Projects */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">My Projects</h2>
            <Button 
              onClick={() => window.location.href = '/code-generator'}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
            >
              <Code className="mr-2 h-4 w-4" />
              New Project
            </Button>
          </div>

          {projectsLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <PremiumCard key={i} className="p-6">
                  <div className="animate-pulse">
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2 mb-4"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full mb-2"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-2/3"></div>
                  </div>
                </PremiumCard>
              ))}
            </div>
          ) : projects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <PremiumCard key={project.id} className="p-6 group hover:scale-105 transition-transform duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Code className="h-5 w-5 text-indigo-500" />
                      <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
                        {project.name}
                      </h3>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {project.project_type}
                    </Badge>
                  </div>

                  {project.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                  )}

                  <div className="flex items-center space-x-2 mb-4">
                    <Clock className="h-3 w-3 text-slate-400" />
                    <span className="text-xs text-slate-500">
                      {new Date(project.created_at).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                      onClick={() => {
                        // Navigate to code generator with this project's code
                        window.location.href = `/code-generator?code=${encodeURIComponent(project.code || '')}`
                      }}
                    >
                      Open
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400"
                      onClick={() => {
                        if (confirm('Are you sure you want to delete this project?')) {
                          deleteProject(project.id)
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </PremiumCard>
              ))}
            </div>
          ) : (
            <PremiumCard className="p-8 text-center">
              <Code className="h-12 w-12 mx-auto mb-4 text-slate-400" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No Projects Yet</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Start creating Arduino projects to see them here.
              </p>
              <Button 
                onClick={() => window.location.href = '/code-generator'}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
              >
                Create Your First Project
              </Button>
            </PremiumCard>
          )}
        </div>

        {/* Coming Soon Features */}
        <PremiumCard className="p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            More Features Coming Soon
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            We're working on adding project management, progress tracking, and more personalized features.
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-left">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Project Management</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">Save and organize your Arduino projects</p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Progress Tracking</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">Track your learning journey and achievements</p>
            </div>
          </div>
        </PremiumCard>
      </div>
    </PageLayout>
  )
}
