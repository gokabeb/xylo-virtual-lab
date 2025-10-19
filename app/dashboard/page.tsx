"use client"
import { Code, Cpu, Zap, User, FolderOpen, Plus, ArrowRight, Clock, Star } from "lucide-react"
import { PremiumCard } from "@/components/premium-card"
import { PageLayout } from "@/components/page-layout"
import { CTAButton } from "@/components/cta-button"
import { Badge } from "@/components/ui/badge"
import { useUser } from "@/contexts/UserContext"
import { useProjects } from "@/hooks/useProjects"

export default function DashboardPage() {
  const { user, profile, loading } = useUser()
  const { projects, loading: projectsLoading } = useProjects()

  const features = [
    {
      title: "Code Generator",
      description: "Write and test robotics code with AI assistance",
      icon: Code,
      href: "/code-generator",
      color: "from-blue-500 to-cyan-500",
      status: "Ready",
    },
    {
      title: "Circuit Builder",
      description: "Design virtual circuits with drag-and-drop components",
      icon: Cpu,
      href: "/circuit-builder",
      color: "from-purple-500 to-pink-500",
      status: "Ready",
    },
    {
      title: "Debug View",
      description: "Monitor and debug your robots with AI suggestions",
      icon: Zap,
      href: "/debug-view",
      color: "from-emerald-500 to-teal-500",
      status: "Ready",
    },
  ]

  // Get recent projects (last 3)
  const recentProjects = projects.slice(0, 3).map(project => ({
    id: project.id,
    name: project.name,
    modified: getRelativeTime(project.updated_at),
    progress: 100 // All saved projects are considered complete
  }))

  function getRelativeTime(dateString: string) {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`
    if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`
    return date.toLocaleDateString()
  }

  if (loading) {
    return (
      <PageLayout title="Dashboard" subtitle="Your premium robotics development workspace">
        <div className="text-center py-20">
          <div className="animate-spin h-8 w-8 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto"></div>
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout title="Dashboard" subtitle="Your premium robotics development workspace">
      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {/* Main Features */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Development Tools</h2>
            <Badge className="bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 text-indigo-700 dark:text-indigo-300 border-indigo-200/50 dark:border-indigo-700/50">
              Premium Access
            </Badge>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <PremiumCard key={index} hover className="p-6 group">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-500`}
                  >
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {feature.status}
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">{feature.description}</p>
                <CTAButton
                  href={feature.href}
                  variant="ghost"
                  size="sm"
                  className="group-hover:bg-white/40 dark:group-hover:bg-slate-800/40"
                >
                  <span>Launch Tool</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </CTAButton>
              </PremiumCard>
            ))}

            {/* Quick Start */}
            <PremiumCard hover className="p-6 group md:col-span-2">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-500">
                  <Plus className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-1">Quick Start Project</h3>
                  <p className="text-slate-600 dark:text-slate-400">Begin with a template or start from scratch</p>
                </div>
                <CTAButton href="/code-generator" variant="secondary" size="sm">
                  Start Building
                </CTAButton>
              </div>
            </PremiumCard>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Quick View */}
          <PremiumCard className="p-6">
            {user ? (
              <>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                    {profile?.full_name?.charAt(0) || user.email?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {profile?.full_name || user.email?.split('@')[0] || 'User'}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Premium Member</p>
                  </div>
                </div>
                <CTAButton href="/profile" variant="ghost" size="sm" className="w-full">
                  <User className="mr-2 h-4 w-4" />
                  View Profile
                </CTAButton>
              </>
            ) : (
              <>
                <div className="text-center mb-4">
                  <User className="h-12 w-12 mx-auto mb-2 text-slate-400" />
                  <p className="text-sm text-slate-600 dark:text-slate-400">Sign in to track your progress</p>
                </div>
                <CTAButton href="/auth" variant="ghost" size="sm" className="w-full">
                  Sign In
                </CTAButton>
              </>
            )}
          </PremiumCard>

          {/* Recent Projects */}
          <PremiumCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900 dark:text-white">Recent Projects</h3>
              <FolderOpen className="h-4 w-4 text-slate-500" />
            </div>
            {projectsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : recentProjects.length > 0 ? (
              <div className="space-y-3">
                {recentProjects.map((project) => (
                  <div 
                    key={project.id} 
                    className="group cursor-pointer"
                    onClick={() => window.location.href = '/profile'}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
                        {project.name}
                      </p>
                      <Star className="h-3 w-3 text-yellow-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-3 w-3 text-slate-400" />
                        <span className="text-xs text-slate-500">{project.modified}</span>
                      </div>
                      <span className="text-xs text-slate-500">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1 mt-2">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-1 rounded-full transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FolderOpen className="h-8 w-8 mx-auto mb-2 text-slate-400" />
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">No projects yet</p>
                <CTAButton href="/code-generator" size="sm">
                  Create Project
                </CTAButton>
              </div>
            )}
          </PremiumCard>
        </div>
      </div>
    </PageLayout>
  )
}
