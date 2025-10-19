import type React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface CTAButtonProps {
  href: string
  children: React.ReactNode
  variant?: "primary" | "secondary" | "ghost"
  className?: string
  size?: "sm" | "md" | "lg"
  disabled?: boolean
}

export function CTAButton({ href, children, variant = "primary", className, size = "md", disabled }: CTAButtonProps) {
  const sizeClasses = {
    sm: "px-6 py-3 text-sm",
    md: "px-8 py-4 text-lg",
    lg: "px-10 py-5 text-xl",
  }

  return (
    <Link
      href={disabled ? "#" : href}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl font-semibold transition-all duration-500 shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95",
        sizeClasses[size],
        variant === "primary" &&
          "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700",
        variant === "secondary" &&
          "backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 text-slate-900 dark:text-white border border-white/10 dark:border-slate-700/10 hover:bg-white/80 dark:hover:bg-slate-800/80",
        variant === "ghost" &&
          "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/20 dark:hover:bg-slate-800/20",
        disabled && "opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-lg pointer-events-none",
        className,
      )}
    >
      {children}
    </Link>
  )
}
