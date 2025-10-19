"use client"
import { ArrowRight, Play, Sparkles, Shield, Zap } from "lucide-react"
import { PremiumCard } from "@/components/premium-card"
import { PageLayout } from "@/components/page-layout"
import { CTAButton } from "@/components/cta-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { toast } from "sonner"

export default function LandingPage() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email || !email.includes('@')) {
      toast.error("Please enter a valid email address")
      return
    }

    setIsSubmitting(true)
    
    // Simulate submission (in a real app, you'd send this to your backend/email service)
    setTimeout(() => {
      toast.success("Thank you! We'll keep you updated on new features.")
      setEmail("")
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <PageLayout>
      {/* Hero Section */}
      <div className="text-center mb-32">
        <div className="mb-8">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 border border-indigo-200/50 dark:border-indigo-700/50 mb-8">
            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400 mr-2" />
            <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
              Premium Robotics Education Platform
            </span>
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-slate-900 via-indigo-600 to-purple-600 dark:from-white dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent leading-tight">
          Build Virtual Robots
          <br />
          <span className="text-5xl md:text-7xl">Without Limits</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-12 max-w-4xl mx-auto leading-relaxed">
          Experience the future of robotics education with our premium browser-based platform. Code, simulate, and debug
          with AI-powered assistance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <CTAButton href="/dashboard" size="lg">
            <span>Enter Dashboard</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </CTAButton>
          <CTAButton href="#demo" variant="secondary" size="lg">
            <Play className="mr-2 h-5 w-5" />
            <span>Watch Demo</span>
          </CTAButton>
        </div>

        {/* Demo Video */}
        <PremiumCard className="p-8 max-w-5xl mx-auto mb-20" glow>
          <div
            id="demo"
            className="aspect-video bg-gradient-to-br from-slate-100 via-indigo-50 to-purple-50 dark:from-slate-800 dark:via-indigo-900/20 dark:to-purple-900/20 rounded-xl flex items-center justify-center"
          >
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl">
                <Play className="h-8 w-8 text-white ml-1" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Interactive Demo Experience
              </h3>
              <p className="text-slate-500 dark:text-slate-400">Premium Loom integration placeholder</p>
            </div>
          </div>
        </PremiumCard>
      </div>

      {/* Features Section */}
      <div className="mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Why Choose Xylo?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Premium features designed for the next generation of robotics engineers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <PremiumCard hover className="p-8 text-center group">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">Enterprise Security</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Bank-level security with encrypted data transmission and secure cloud storage for all your projects.
            </p>
          </PremiumCard>

          <PremiumCard hover className="p-8 text-center group">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">AI-Powered Learning</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Advanced AI tutoring system that adapts to your learning style and provides personalized guidance.
            </p>
          </PremiumCard>

          <PremiumCard hover className="p-8 text-center group">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">Lightning Fast</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Optimized for performance with instant compilation and real-time simulation feedback.
            </p>
          </PremiumCard>
        </div>
      </div>

      {/* CTA Section */}
      <PremiumCard className="p-12 text-center max-w-2xl mx-auto" glow>
        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Ready to Start Building?</h3>
        <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
          Start your robotics journey today. Get notified about new lessons and features.
        </p>
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <Input
            placeholder="Enter your email for updates"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white/50 dark:bg-slate-800/50 border-white/20 dark:border-slate-700/20 h-12 text-lg rounded-xl"
            disabled={isSubmitting}
          />
          <Button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {isSubmitting ? "Subscribing..." : "Get Updates"}
          </Button>
        </form>
      </PremiumCard>
    </PageLayout>
  )
}
