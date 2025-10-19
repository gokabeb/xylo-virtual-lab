import { GlassCard } from "./glass-card"
import type { LucideIcon } from "lucide-react"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <GlassCard hover className="p-6">
      <div className="flex items-center space-x-4 mb-4">
        <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">
          <Icon className="h-6 w-6 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </GlassCard>
  )
}
