"use client"
import { Code, Terminal, ArrowRight, Play, Save, Download, Sparkles, Loader2, FolderPlus } from "lucide-react"
import { PremiumCard } from "@/components/premium-card"
import { PageLayout } from "@/components/page-layout"
import { CTAButton } from "@/components/cta-button"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import { useUser } from "@/contexts/UserContext"
import { useProjects } from "@/hooks/useProjects"
import { useSearchParams } from "next/navigation"

export default function CodeGeneratorPage() {
  const searchParams = useSearchParams()
  const [prompt, setPrompt] = useState("")
  const [generatedCode, setGeneratedCode] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [consoleOutput, setConsoleOutput] = useState<string[]>([])
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false)
  const [projectName, setProjectName] = useState("")
  const [projectDescription, setProjectDescription] = useState("")
  
  const { user } = useUser()
  const { createProject } = useProjects()

  // Load code from URL parameter if present
  useEffect(() => {
    const codeParam = searchParams.get('code')
    if (codeParam) {
      try {
        const decodedCode = decodeURIComponent(codeParam)
        setGeneratedCode(decodedCode)
        setConsoleOutput([
          "[System] 📂 Project loaded from saved data",
          "[System] ✅ Code ready for editing"
        ])
      } catch (error) {
        console.error('Error loading code from URL:', error)
        toast.error("Failed to load project")
      }
    }
  }, [searchParams])

  const generateCode = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a description of what you want to build")
      return
    }

    setIsGenerating(true)
    setConsoleOutput(prev => [...prev, "[AI] 🤖 Starting code generation..."])

    try {
      const response = await fetch('/api/generate-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      })

      const data = await response.json()

      if (!response.ok) {
        const errorMessage = data.error || 'Failed to generate code'
        throw new Error(errorMessage)
      }

      setGeneratedCode(data.code)
      setConsoleOutput(prev => [
        ...prev,
        "[AI] ✅ Code generated successfully!",
        "[AI] 📝 Code ready for compilation",
        "[AI] 💡 Tip: Review the code before uploading to your Arduino"
      ])
      toast.success("Code generated successfully!")
    } catch (error) {
      console.error('Error:', error)
      setConsoleOutput(prev => [
        ...prev,
        "[AI] ❌ Error generating code",
        `[AI] Error: ${error instanceof Error ? error.message : 'Unknown error'}`
      ])
      toast.error("Failed to generate code. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  const saveCodeToFile = () => {
    if (!generatedCode) {
      toast.error("No code to save")
      return
    }

    const blob = new Blob([generatedCode], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'arduino_sketch.ino'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success("Code saved as arduino_sketch.ino")
  }

  const saveProject = async () => {
    if (!generatedCode) {
      toast.error("No code to save")
      return
    }

    if (!projectName.trim()) {
      toast.error("Please enter a project name")
      return
    }

    if (!user) {
      toast.error("Please sign in to save projects")
      return
    }

    try {
      await createProject({
        name: projectName,
        description: projectDescription || null,
        code: generatedCode,
        project_type: 'arduino'
      })

      setProjectName("")
      setProjectDescription("")
      setIsSaveDialogOpen(false)
    } catch (error) {
      console.error('Error saving project:', error)
    }
  }

  const copyToClipboard = () => {
    if (!generatedCode) {
      toast.error("No code to copy")
      return
    }

    navigator.clipboard.writeText(generatedCode)
    toast.success("Code copied to clipboard")
  }

  return (
    <PageLayout title="Code Generator" subtitle="Premium AI-powered robotics code editor">
      {/* AI Prompt Section */}
      <PremiumCard className="p-6 mb-8" glow>
        <div className="flex items-center space-x-3 mb-4">
          <Sparkles className="h-6 w-6 text-purple-500" />
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">AI Code Generator</h3>
        </div>
        <div className="space-y-4">
          <Textarea
            placeholder="Describe what you want to build... (e.g., 'Create an Arduino program that controls an LED with a button, and also reads temperature from a sensor')"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="min-h-[100px] bg-white/50 dark:bg-slate-800/50 border-white/20 dark:border-slate-700/20 resize-none"
          />
          <Button
            onClick={generateCode}
            disabled={isGenerating || !prompt.trim()}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Code
              </>
            )}
          </Button>
        </div>
      </PremiumCard>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          {user ? (
            <Dialog open={isSaveDialogOpen} onOpenChange={setIsSaveDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  disabled={!generatedCode}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <FolderPlus className="mr-2 h-4 w-4" />
                  Save Project
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Save Arduino Project</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="project-name">Project Name</Label>
                    <Input
                      id="project-name"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      placeholder="Enter project name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="project-description">Description (Optional)</Label>
                    <Textarea
                      id="project-description"
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      placeholder="Enter project description"
                      className="min-h-[80px]"
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsSaveDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={saveProject} disabled={!projectName.trim()}>
                      Save Project
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ) : (
            <Button
              disabled={!generatedCode}
              variant="outline"
              className="backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 border-white/10 dark:border-slate-700/10 hover:bg-white/80 dark:hover:bg-slate-800/80"
              onClick={() => toast.error("Please sign in to save projects")}
            >
              <FolderPlus className="mr-2 h-4 w-4" />
              Save Project
            </Button>
          )}
          <Button
            onClick={saveCodeToFile}
            disabled={!generatedCode}
            variant="outline"
            className="backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 border-white/10 dark:border-slate-700/10 hover:bg-white/80 dark:hover:bg-slate-800/80"
          >
            <Save className="mr-2 h-4 w-4" />
            Download
          </Button>
          <Button
            onClick={copyToClipboard}
            disabled={!generatedCode}
            variant="outline"
            className="backdrop-blur-xl bg-white/60 dark:bg-slate-800/60 border-white/10 dark:border-slate-700/10 hover:bg-white/80 dark:hover:bg-slate-800/80"
          >
            <Download className="mr-2 h-4 w-4" />
            Copy
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {/* Code Editor */}
        <PremiumCard className="p-6" glow>
          <div className="flex items-center space-x-3 mb-6">
            <Code className="h-6 w-6 text-indigo-500" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Generated Code</h3>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            </div>
          </div>

          <div className="h-96 bg-slate-950 dark:bg-slate-900 rounded-xl p-6 font-mono text-sm overflow-auto relative">
            {generatedCode ? (
              <pre className="text-slate-300 whitespace-pre-wrap">
                <code>{generatedCode}</code>
              </pre>
            ) : (
              <div className="text-slate-500 text-center mt-20">
                <Code className="h-12 w-12 mx-auto mb-4 text-slate-600" />
                <p>Generated code will appear here</p>
                <p className="text-sm mt-2">Enter a description above and click "Generate Code"</p>
              </div>
            )}
          </div>
        </PremiumCard>

        {/* Console Output */}
        <PremiumCard className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Terminal className="h-6 w-6 text-emerald-500" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">AI Console</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-slate-500">Live</span>
            </div>
          </div>

          <div className="h-96 bg-slate-950 dark:bg-slate-900 rounded-xl p-6 font-mono text-sm overflow-y-auto">
            {consoleOutput.length > 0 ? (
              consoleOutput.map((output, index) => (
                <div key={index} className="text-emerald-400 mb-2">
                  {output}
                </div>
              ))
            ) : (
              <div className="text-slate-500 text-center mt-20">
                <Terminal className="h-12 w-12 mx-auto mb-4 text-slate-600" />
                <p>AI activity will appear here</p>
                <p className="text-sm mt-2">Start generating code to see AI feedback</p>
              </div>
            )}
            {isGenerating && (
              <div className="text-emerald-400 animate-pulse">_</div>
            )}
          </div>
        </PremiumCard>
      </div>

      <div className="text-center">
        <CTAButton href="/circuit-builder" size="lg">
          <span>Go to Circuit Builder</span>
          <ArrowRight className="ml-2 h-5 w-5" />
        </CTAButton>
      </div>
    </PageLayout>
  )
}
