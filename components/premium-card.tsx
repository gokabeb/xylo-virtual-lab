import type React from "react"
import { cn } from "@/lib/utils"

interface PremiumCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
}

export function PremiumCard({ children, className, hover = false, glow = false }: PremiumCardProps) {
  return (
    <div
      className={cn(
        "backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 border border-white/10 dark:border-slate-700/10 rounded-2xl shadow-xl",
        hover &&
          "premium-card-hover cursor-pointer hover:bg-white/80 dark:hover:bg-slate-900/80 hover:border-white/20 dark:hover:border-slate-600/20",
        glow &&
          "shadow-indigo-500/10 dark:shadow-indigo-400/10 hover:shadow-indigo-500/20 dark:hover:shadow-indigo-400/20",
        className,
      )}
      data-cursor={hover ? "pointer" : undefined}
    >
      {children}
    </div>
  )
}
