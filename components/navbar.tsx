"use client"
import Link from "next/link"
import { useState } from "react"
import { ChevronDown, User, Code, Cpu, Zap, FolderOpen, BookOpen, LogIn, LogOut } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { useUser } from "@/contexts/UserContext"
import { cn } from "@/lib/utils"

const navigationItems = [
  { href: "/dashboard", label: "Dashboard", icon: FolderOpen },
  { href: "/lessons", label: "Lessons", icon: BookOpen },
  { href: "/code-generator", label: "Code Generator", icon: Code },
  { href: "/circuit-builder", label: "Circuit Builder", icon: Cpu },
  { href: "/debug-view", label: "Debug View", icon: Zap },
  { href: "/profile", label: "Profile", icon: User },
]

export function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const { user, profile, loading, signInWithGoogle, signOut } = useUser()

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-950/80 border-b border-white/10 dark:border-slate-800/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
          >
            Xylo
          </Link>

          <div className="flex items-center space-x-4">
            {/* Navigation Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-white/10 dark:border-slate-700/10 hover:bg-white/80 dark:hover:bg-slate-800/80 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <span className="text-slate-700 dark:text-slate-300 font-medium">Navigate</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-slate-500 transition-transform duration-300",
                    isDropdownOpen && "rotate-180",
                  )}
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 backdrop-blur-xl bg-white/90 dark:bg-slate-900/90 border border-white/10 dark:border-slate-700/10 rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-top-2 duration-300">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsDropdownOpen(false)}
                      data-menu-item
                      className="flex items-center space-x-3 px-4 py-3 hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all duration-200 group"
                    >
                      <item.icon className="h-4 w-4 text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200" />
                      <span className="text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white font-medium group-hover:font-bold transition-all duration-200">
                        {item.label}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Auth Section */}
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="w-20 h-8 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
                <span className="text-xs text-slate-500">Loading...</span>
              </div>
            ) : user ? (
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {profile?.full_name || user.email}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {user.email}
                  </p>
                </div>
                <Button
                  onClick={signOut}
                  variant="outline"
                  size="sm"
                  className="backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 border-white/10 dark:border-slate-700/10 hover:bg-white/80 dark:hover:bg-slate-800/80"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button
                onClick={signInWithGoogle}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <LogIn className="h-4 w-4 mr-2" />
                Sign in with Google
              </Button>
            )}

            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Backdrop for dropdown */}
      {isDropdownOpen && <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)} />}
    </nav>
  )
}
