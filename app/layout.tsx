import type React from "react"
import type { Metadata } from "next"
import { Sora } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/navbar"
import { SimpleCursor } from "@/components/simple-cursor"
import { UserProvider } from "@/contexts/UserContext"

const sora = Sora({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Xylo Virtual Lab",
  description: "Premium robotics education platform - code and simulate in your browser",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={sora.className}>
        <UserProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
              <SimpleCursor />
              <Navbar />
              <main className="transition-all duration-500 ease-out">{children}</main>
            </div>
          </ThemeProvider>
        </UserProvider>
      </body>
    </html>
  )
}
