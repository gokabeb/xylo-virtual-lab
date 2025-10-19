"use client"
import { Terminal, ArrowRight, Bot, Lightbulb, CheckCircle, AlertTriangle, Info } from "lucide-react"
import { PremiumCard } from "@/components/premium-card"
import { PageLayout } from "@/components/page-layout"
import { CTAButton } from "@/components/cta-button"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function DebugViewPage() {
  const aiSuggestions = [
    {
      type: "error",
      title: "Motor Voltage Issue Detected",
      description: "Your motor is receiving insufficient voltage. Try checking the power supply connections.",
      action: "Fix Wiring",
      priority: "high",
    },
    {
      type: "warning",
      title: "Connection Timeout",
      description: "Serial connection is timing out. Consider adding retry logic to your code.",
      action: "Add Retry Logic",
      priority: "medium",
    },
    {
      type: "suggestion",
      title: "Performance Optimization",
      description: "Your main loop could benefit from a small delay to improve stability.",
      action: "Optimize Code",
      priority: "low",
    },
  ]

  return (
    <PageLayout title="Debug View" subtitle="AI-powered debugging and monitoring suite">
      {/* Demo Notice */}
      <Alert className="mb-8 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
        <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        <AlertDescription className="text-blue-800 dark:text-blue-300">
          <strong>Demo Mode:</strong> This is a demonstration of debugging features. 
          Connect a real Arduino device via Web Serial API for live monitoring. 
          The data shown below is simulated for demonstration purposes.
        </AlertDescription>
      </Alert>

      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {/* Serial Monitor */}
        <PremiumCard className="p-6" glow>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Terminal className="h-6 w-6 text-emerald-500" />
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Smart Serial Monitor</h3>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-slate-500">Live</span>
            </div>
          </div>

          <div className="debug-console-placeholder h-80 bg-slate-950 dark:bg-slate-900 rounded-xl p-6 font-mono text-sm overflow-y-auto relative">
            <div className="absolute top-2 right-2 text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">DEMO DATA</div>
            <div className="text-slate-500 mb-2">[System] Waiting for device connection...</div>
            <div className="text-slate-600 mb-2">[Demo] Simulated serial monitor output:</div>
            <div className="text-emerald-400 mb-2">[16:42:10] ✓ System initialized</div>
            <div className="text-blue-400 mb-2">[16:42:11] ✓ Sensor readings: OK</div>
            <div className="text-yellow-400 mb-2">[16:42:12] ⚠ Warning: Motor voltage low (4.2V)</div>
            <div className="text-red-400 mb-2">[16:42:13] ✗ Error: Connection timeout on port 2</div>
            <div className="text-slate-300 mb-2">[16:42:14] → Attempting reconnection...</div>
            <div className="text-emerald-400 mb-2">[16:42:15] ✓ Connection restored</div>
            <div className="text-indigo-400 mb-2">[16:42:16] 🤖 AI: Voltage issue detected, check power supply</div>
            <div className="text-blue-400 mb-2">[16:42:17] ✓ Robot operational</div>
            <div className="text-purple-400 mb-2">[16:42:18] 📊 Performance: 98.5% uptime</div>
            <div className="text-slate-600 mb-2 mt-4">Connect an Arduino to see real-time data</div>
            <div className="animate-pulse text-slate-400">_</div>
          </div>
        </PremiumCard>

        {/* AI Debug Assistant */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bot className="h-6 w-6 text-purple-500" />
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">AI Debug Assistant</h3>
            </div>
            <Badge className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 border-purple-200/50 dark:border-purple-700/50">
              AI Demo
            </Badge>
          </div>

          {aiSuggestions.map((suggestion, index) => (
            <PremiumCard key={index} className="p-6 group hover:shadow-2xl transition-all duration-500">
              <div className="flex items-start space-x-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${
                    suggestion.type === "error"
                      ? "bg-gradient-to-r from-red-500 to-pink-500"
                      : suggestion.type === "warning"
                        ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                        : "bg-gradient-to-r from-blue-500 to-indigo-500"
                  }`}
                >
                  {suggestion.type === "error" ? (
                    <AlertTriangle className="h-5 w-5 text-white" />
                  ) : suggestion.type === "warning" ? (
                    <AlertTriangle className="h-5 w-5 text-white" />
                  ) : (
                    <Lightbulb className="h-5 w-5 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-slate-900 dark:text-white">{suggestion.title}</h4>
                    <Badge
                      variant={
                        suggestion.priority === "high"
                          ? "destructive"
                          : suggestion.priority === "medium"
                            ? "default"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {suggestion.priority}
                    </Badge>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">{suggestion.description}</p>
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled
                      className="opacity-50"
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      {suggestion.action}
                    </Button>
                    <span className="text-xs text-slate-500">(Demo)</span>
                  </div>
                </div>
              </div>
            </PremiumCard>
          ))}
        </div>
      </div>

      <div className="text-center">
        <CTAButton href="/circuit-builder" size="lg">
          <span>Build Circuit in Wokwi</span>
          <ArrowRight className="ml-2 h-5 w-5" />
        </CTAButton>
      </div>
    </PageLayout>
  )
}
