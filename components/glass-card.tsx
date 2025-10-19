import type React from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        "backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 border border-white/20 dark:border-slate-700/20 rounded-2xl shadow-xl",
        hover && "hover:bg-white/70 dark:hover:bg-slate-800/70 transition-all duration-300 cursor-pointer",
        className,
      )}
    >
      {children}
    </div>
  )
}
