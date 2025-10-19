import { Lightbulb } from "lucide-react"
import { GlassCard } from "./glass-card"

interface AITipProps {
  title: string
  description: string
}

export function AITip({ title, description }: AITipProps) {
  return (
    <GlassCard className="p-6">
      <div className="flex items-start space-x-4">
        <div className="p-2 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500">
          <Lightbulb className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
          <p className="text-slate-600 dark:text-slate-400">{description}</p>
        </div>
      </div>
    </GlassCard>
  )
}
