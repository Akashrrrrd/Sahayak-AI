"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mic, Camera, BookOpen, Calendar, MessageCircle, Palette, CheckCircle } from "lucide-react"
import VoiceInput from "@/components/voice-input"
import ImageWorksheet from "@/components/image-worksheet"
import QuestionAnswer from "@/components/question-answer"
import LessonPlanner from "@/components/lesson-planner"
import VisualAids from "@/components/visual-aids"
import QuizCreator from "@/components/quiz-creator"
import ThemeToggle from "@/components/theme-toggle"

const features = [
  {
    id: "voice",
    title: "Voice Content Generation",
    description: "Generate teaching content using voice commands",
    icon: Mic,
    color: "bg-blue-600 dark:bg-blue-700",
    hoverColor: "hover:bg-blue-700 dark:hover:bg-blue-800",
  },
  {
    id: "worksheet",
    title: "Image to Worksheet",
    description: "Convert textbook photos into differentiated worksheets",
    icon: Camera,
    color: "bg-emerald-600 dark:bg-emerald-700",
    hoverColor: "hover:bg-emerald-700 dark:hover:bg-emerald-800",
  },
  {
    id: "qa",
    title: "Instant Q&A",
    description: "Get immediate answers to student questions with local analogies",
    icon: MessageCircle,
    color: "bg-indigo-600 dark:bg-indigo-700",
    hoverColor: "hover:bg-indigo-700 dark:hover:bg-indigo-800",
  },
  {
    id: "planner",
    title: "Lesson Planner",
    description: "Create weekly lesson plans with activities and assessments",
    icon: Calendar,
    color: "bg-teal-600 dark:bg-teal-700",
    hoverColor: "hover:bg-teal-700 dark:hover:bg-teal-800",
  },
  {
    id: "visual",
    title: "Visual Aids",
    description: "Generate chalkboard-friendly diagrams and illustrations",
    icon: Palette,
    color: "bg-violet-600 dark:bg-violet-700",
    hoverColor: "hover:bg-violet-700 dark:hover:bg-violet-800",
  },
  {
    id: "quiz",
    title: "Quiz Creator",
    description: "Generate interactive quizzes and assessments for classroom use",
    icon: CheckCircle,
    color: "bg-slate-600 dark:bg-slate-700",
    hoverColor: "hover:bg-slate-700 dark:hover:bg-slate-800",
  },
]

export default function SahayakAI() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null)

const renderFeatureComponent = () => {
  switch (activeFeature) {
    case "voice":
      return <VoiceInput />
    case "worksheet":
      return <ImageWorksheet />
    case "qa":
      return <QuestionAnswer />
    case "planner":
      return <LessonPlanner />
    case "visual":
      return <VisualAids />
    case "quiz":
      return <QuizCreator />
    default:
      return null
  }
}

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-800 dark:to-gray-700 transition-colors">
      <div className="container mx-auto px-4 py-8 sm:py-12 lg:py-16 xl:py-20 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-8">
            <div className="flex items-center justify-center gap-4">
              <BookOpen className="h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 text-emerald-600 dark:text-emerald-400" />
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-800 dark:text-white tracking-tight">Sahayak AI</h1>
            </div>
            <ThemeToggle className="shrink-0" />
          </div>
          <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto px-4 leading-relaxed">
            AI-powered teaching assistant for India's multi-grade classrooms
          </p>
          <Badge variant="secondary" className="mt-6 text-base px-6 py-3 shadow-professional hover-lift">
            Real-time • Powered by Perplexity AI • Culturally Relevant
          </Badge>
        </div>

        {/* Feature Grid */}
        {!activeFeature && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 mb-12 sm:mb-16 lg:mb-20">
            {features.map((feature) => {
              const IconComponent = feature.icon
              return (
                <Card
                  key={feature.id}
                  className="cursor-pointer hover-lift shadow-professional-lg dark:bg-slate-800 dark:border-slate-700 border-0 bg-white/95 backdrop-blur-md transition-all duration-300 group"
                  onClick={() => setActiveFeature(feature.id)}
                >
                  <CardHeader className="pb-6">
                    <div className="flex flex-col items-center gap-4">
                      <div className={`p-5 rounded-2xl ${feature.color} ${feature.hoverColor} shadow-professional-lg group-hover:scale-105 transition-all duration-300`}>
                        <IconComponent className="h-10 w-10 sm:h-12 sm:w-12 text-white" />
                      </div>
                      <CardTitle className="text-xl sm:text-2xl lg:text-3xl dark:text-white font-bold text-center leading-tight">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 text-center">
                    <CardDescription className="text-base sm:text-lg lg:text-xl dark:text-gray-300 leading-relaxed px-4 font-medium">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Active Feature Component */}
        {activeFeature && (
          <div className="mb-12 sm:mb-16">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8 sm:mb-10">
              <Button
                variant="outline"
                onClick={() => setActiveFeature(null)}
                className="dark:border-gray-600 dark:text-gray-300 shadow-professional hover-lift self-start"
              >
                ← Back to Dashboard
              </Button>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800 dark:text-white flex-1 text-left sm:text-center">
                {features.find((f) => f.id === activeFeature)?.title}
              </h2>
            </div>
            <div className="max-w-4xl mx-auto">
              {renderFeatureComponent()}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-20 lg:mt-24">
          <Card className="shadow-professional-lg hover-lift dark:bg-gray-800 dark:border-gray-700 border-0 bg-white/90 backdrop-blur-md rounded-2xl overflow-hidden">
            <CardContent className="p-8 text-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/20 dark:to-blue-800/20 -z-10"></div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-600 dark:text-blue-400 mb-4 relative z-10">AI</div>
              <div className="text-base sm:text-lg text-gray-700 dark:text-gray-300 font-semibold relative z-10">Powered by Perplexity</div>
            </CardContent>
          </Card>
          <Card className="shadow-professional-lg hover-lift dark:bg-gray-800 dark:border-gray-700 border-0 bg-white/90 backdrop-blur-md rounded-2xl overflow-hidden">
            <CardContent className="p-8 text-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/20 dark:to-green-800/20 -z-10"></div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-green-600 dark:text-green-400 mb-4 relative z-10">12</div>
              <div className="text-base sm:text-lg text-gray-700 dark:text-gray-300 font-semibold relative z-10">Grade Levels (1-12)</div>
            </CardContent>
          </Card>
          <Card className="shadow-professional-lg hover-lift dark:bg-gray-800 dark:border-gray-700 border-0 bg-white/90 backdrop-blur-md rounded-2xl overflow-hidden">
            <CardContent className="p-8 text-center relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/20 dark:to-purple-800/20 -z-10"></div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-purple-600 dark:text-purple-400 mb-4 relative z-10">∞</div>
              <div className="text-base sm:text-lg text-gray-700 dark:text-gray-300 font-semibold relative z-10">Real-time Content</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
