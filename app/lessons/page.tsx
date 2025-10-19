import { BookOpen, Play, Clock, Star, ArrowRight, Code, Cpu, Zap, Thermometer, Camera, Bot, Lightbulb } from "lucide-react"
import { PremiumCard } from "@/components/premium-card"
import { PageLayout } from "@/components/page-layout"
import { CTAButton } from "@/components/cta-button"
import { Badge } from "@/components/ui/badge"

export default function LessonsPage() {
  const lessons = [
    {
      id: 1,
      title: "Getting Started with Arduino",
      description: "Learn the basics of Arduino programming and circuit design",
      duration: "2 hours",
      difficulty: "Beginner",
      icon: Cpu,
      color: "from-blue-500 to-cyan-500",
      progress: 0,
      features: ["Basic Syntax", "Digital I/O", "Serial Communication"],
      status: "Available"
    },
    {
      id: 2,
      title: "LED Control & Patterns",
      description: "Master LED control and create beautiful light patterns",
      duration: "1.5 hours",
      difficulty: "Beginner",
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
      progress: 25,
      features: ["PWM Control", "Pattern Creation", "Color Mixing"],
      status: "In Progress"
    },
    {
      id: 3,
      title: "Sensor Integration",
      description: "Learn to work with various sensors and data collection",
      duration: "3 hours",
      difficulty: "Intermediate",
      icon: Thermometer,
      color: "from-red-500 to-pink-500",
      progress: 0,
      features: ["Temperature Sensors", "Motion Detection", "Data Logging"],
      status: "Available"
    },
    {
      id: 4,
      title: "Motor Control & Robotics",
      description: "Build and control motors for robotic applications",
      duration: "4 hours",
      difficulty: "Intermediate",
      icon: Bot,
      color: "from-purple-500 to-indigo-500",
      progress: 0,
      features: ["DC Motors", "Servo Control", "Movement Patterns"],
      status: "Coming Soon"
    },
    {
      id: 5,
      title: "Advanced Programming",
      description: "Master advanced Arduino concepts and optimization",
      duration: "5 hours",
      difficulty: "Advanced",
      icon: Code,
      color: "from-emerald-500 to-teal-500",
      progress: 0,
      features: ["Interrupts", "Memory Management", "Code Optimization"],
      status: "Coming Soon"
    },
    {
      id: 6,
      title: "Computer Vision Basics",
      description: "Introduction to camera modules and image processing",
      duration: "6 hours",
      difficulty: "Advanced",
      icon: Camera,
      color: "from-pink-500 to-rose-500",
      progress: 0,
      features: ["Camera Setup", "Image Processing", "Object Detection"],
      status: "Coming Soon"
    }
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-700"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 border-yellow-200 dark:border-yellow-700"
      case "Advanced":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-700"
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-300 border-slate-200 dark:border-slate-700"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-700"
      case "In Progress":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-700"
      case "Coming Soon":
        return "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-300 border-slate-200 dark:border-slate-700"
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-300 border-slate-200 dark:border-slate-700"
    }
  }

  return (
    <PageLayout title="Learning Path" subtitle="Premium robotics education curriculum">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 border border-indigo-200/50 dark:border-indigo-700/50 mb-6">
          <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400 mr-2" />
          <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
            Structured Learning Path
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
          Master Robotics Programming
        </h2>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          Follow our carefully crafted curriculum designed by robotics experts. Progress from basics to advanced concepts.
        </p>
      </div>

      {/* Lessons Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {lessons.map((lesson, index) => (
          <PremiumCard key={lesson.id} hover className="p-6 group">
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-12 h-12 bg-gradient-to-r ${lesson.color} rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-500`}
              >
                <lesson.icon className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col items-end space-y-2">
                <Badge className={`text-xs ${getStatusColor(lesson.status)}`}>
                  {lesson.status}
                </Badge>
                <Badge className={`text-xs ${getDifficultyColor(lesson.difficulty)}`}>
                  {lesson.difficulty}
                </Badge>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
              {lesson.title}
            </h3>

            <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              {lesson.description}
            </p>

            {/* Progress Bar */}
            {lesson.progress > 0 && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-slate-600 dark:text-slate-400">Progress</span>
                  <span className="text-slate-900 dark:text-white font-medium">{lesson.progress}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${lesson.progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Features */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">What you'll learn:</h4>
              <div className="flex flex-wrap gap-2">
                {lesson.features.map((feature, featureIndex) => (
                  <Badge key={featureIndex} variant="outline" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Lesson Info */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4 text-sm text-slate-500">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{lesson.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4" />
                  <span>{lesson.difficulty}</span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            {lesson.status === "Coming Soon" ? (
              <div className="w-full text-center py-2 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-sm font-medium">
                Coming Soon
              </div>
            ) : (
              <CTAButton
                href={`/lessons/${lesson.id}`}
                variant="primary"
                size="sm"
                className="w-full group-hover:bg-white/40 dark:group-hover:bg-slate-800/40"
              >
                {lesson.progress > 0 ? (
                  <>
                    <span>Continue</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    <span>Start Lesson</span>
                  </>
                )}
              </CTAButton>
            )}
          </PremiumCard>
        ))}
      </div>

      {/* CTA Section */}
      <PremiumCard className="p-12 text-center max-w-2xl mx-auto" glow>
        <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-2xl">
          <Lightbulb className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Ready to Start Learning?</h3>
        <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
          Begin your robotics journey with our comprehensive curriculum. Each lesson builds upon the previous one.
        </p>
        <CTAButton href="/lessons/1" size="lg">
          <span>Start with Lesson 1</span>
          <ArrowRight className="ml-2 h-5 w-5" />
        </CTAButton>
      </PremiumCard>
    </PageLayout>
  )
} 