import { GlassCard } from "./glass-card"
import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  lastModified: string
  thumbnail?: string
}

export function ProjectCard({ title, description, lastModified, thumbnail }: ProjectCardProps) {
  return (
    <GlassCard hover className="p-6">
      <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg mb-4 flex items-center justify-center">
        {thumbnail ? (
          <img src={thumbnail || "/placeholder.svg"} alt={title} className="w-full h-full object-cover rounded-lg" />
        ) : (
          <div className="text-gray-400 dark:text-gray-500">Project Thumbnail Placeholder</div>
        )}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{description}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
          <Clock className="h-3 w-3 mr-1" />
          {lastModified}
        </div>
        <Button size="sm" variant="outline">
          Open
        </Button>
      </div>
    </GlassCard>
  )
}
