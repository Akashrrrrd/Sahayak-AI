"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { CheckCircle, Download, BookOpen, Target, Clock, Users, Loader2, Lightbulb } from "lucide-react"
import { marked } from "marked"
import DOMPurify from "dompurify"

marked.setOptions({ async: false })

const subjects = [
  { id: "math", name: "Mathematics", icon: "🔢" },
  { id: "science", name: "Science/Physics/Chemistry/Biology", icon: "🔬" },
  { id: "language", name: "English Language & Literature", icon: "📚" },
  { id: "social", name: "Social Studies/History/Geography", icon: "🌍" },
  { id: "art", name: "Art & Craft", icon: "🎨" },
  { id: "computer", name: "Computer Science", icon: "💻" },
  { id: "commerce", name: "Commerce/Economics", icon: "💼" },
  { id: "hindi", name: "Hindi Language", icon: "🇮🇳" },
]

const grades = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]

const sampleTopics = [
  "Basic Addition and Subtraction",
  "Parts of a Plant",
  "Simple Sentences",
  "Indian Independence",
  "Colors and Shapes",
  "Computer Basics",
  "Money and Savings",
  "Hindi Alphabet",
]

export default function QuizCreator() {
  const [selectedSubject, setSelectedSubject] = useState("")
  const [selectedGrade, setSelectedGrade] = useState("")
  const [topic, setTopic] = useState("")
  const [quiz, setQuiz] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [numQuestions, setNumQuestions] = useState(5)

  const generateQuiz = async () => {
    if (!selectedSubject || !selectedGrade || !topic.trim()) return

    setIsGenerating(true)
    try {
      const subject = subjects.find((s) => s.id === selectedSubject)

      const response = await fetch("/api/perplexity", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Create a ${numQuestions}-question quiz for:

Subject: ${subject?.name}
Grade: ${selectedGrade}
Topic: ${topic}

Requirements:
1. Multiple choice questions with 4 options (A, B, C, D)
2. One correct answer per question
3. Questions suitable for the grade level
4. Include answer key at the end
5. Use simple language for younger grades, more advanced for higher grades
6. Incorporate Indian context/examples where relevant
7. Format clearly with numbered questions and bolded correct answers in the key

Format using Markdown for easy reading and printing.`,
            },
          ],
          systemPrompt:
            "You are Sahayak AI creating educational quizzes for Indian classrooms. Make questions engaging, culturally relevant, and appropriate for the specified grade level. For grades 1-5: simple, visual questions. Grades 6-8: conceptual understanding. Grades 9-12: application and analysis level questions suitable for exams.",
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate quiz")
      }

      const data = await response.json()
      setQuiz(data.content)
    } catch (error) {
      console.error("Error generating quiz:", error)
      setQuiz("Sorry, there was an error generating the quiz. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadQuiz = () => {
    const element = document.createElement("a")
    const file = new Blob([quiz], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `quiz-${selectedSubject}-${selectedGrade}-${topic.replace(/\s+/g, "-").toLowerCase()}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const renderMarkdown = (content: string) => {
    const html = marked(content) as string
    return { __html: DOMPurify.sanitize(html) }
  }

  return (
    <div className="space-y-6">
      {/* Main Quiz Generator */}
      <Card className="dark:bg-gray-800 dark:border-gray-700 shadow-professional-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 dark:text-white">
            <CheckCircle className="h-6 w-6 text-green-600" />
            Generate Quiz
          </CardTitle>
          <CardDescription className="text-sm dark:text-gray-400">
            Create customized quizzes for your classroom
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block dark:text-white">Subject</label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.icon} {subject.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block dark:text-white">Grade</label>
              <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                  {grades.map((grade) => (
                    <SelectItem key={grade} value={grade}>
                      Grade {grade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block dark:text-white">Number of Questions</label>
              <Select value={numQuestions.toString()} onValueChange={(value) => setNumQuestions(Number(value))}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[5, 10, 15, 20].map((num) => (
                    <SelectItem key={num} value={num.toString()}>
                      {num} Questions
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block dark:text-white">Topic</label>
            <Input
              placeholder="Enter the topic (e.g., Fractions, Photosynthesis, Indian History)"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full"
            />
          </div>
          <Button
            onClick={generateQuiz}
            disabled={!selectedSubject || !selectedGrade || !topic.trim() || isGenerating}
            className="w-full shadow-professional hover-lift"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating Quiz...
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Generate Quiz
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Quiz */}
      {quiz && (
        <Card className="dark:bg-gray-800 dark:border-gray-700 shadow-professional-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="dark:text-white">Your Quiz</CardTitle>
            <Button
              variant="outline"
              onClick={downloadQuiz}
              className="dark:border-gray-600 dark:text-gray-300 shadow-professional hover-lift bg-transparent"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Quiz
            </Button>
          </CardHeader>
          <CardContent>
            <div
              className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg prose dark:prose-invert max-w-none text-sm max-h-96 overflow-y-auto leading-relaxed"
              dangerouslySetInnerHTML={renderMarkdown(quiz)}
            />
          </CardContent>
        </Card>
      )}

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="dark:bg-gray-800 dark:border-gray-700 shadow-professional">
          <CardContent className="p-6 text-center">
            <Target className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2 dark:text-white">Grade-Appropriate</h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">Questions matched to student level</p>
          </CardContent>
        </Card>

        <Card className="dark:bg-gray-800 dark:border-gray-700 shadow-professional">
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2 dark:text-white">Multiple Choice</h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">Easy to grade format</p>
          </CardContent>
        </Card>

        <Card className="dark:bg-gray-800 dark:border-gray-700 shadow-professional">
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-orange-600 dark:text-orange-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2 dark:text-white">Customizable</h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">Choose number of questions</p>
          </CardContent>
        </Card>

        <Card className="dark:bg-gray-800 dark:border-gray-700 shadow-professional">
          <CardContent className="p-6 text-center">
            <BookOpen className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2 dark:text-white">Answer Key</h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">Included for quick grading</p>
          </CardContent>
        </Card>
      </div>

      {/* Sample Topics */}
      <Card className="dark:bg-gray-800 dark:border-gray-700 shadow-professional">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 dark:text-white">
            <Lightbulb className="h-5 w-5" />
            Try These Topics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sampleTopics.map((sampleTopic, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => setTopic(sampleTopic)}
                className="justify-start text-left h-auto p-3 dark:border-gray-600 dark:text-gray-300 shadow-professional hover-lift"
              >
                {sampleTopic}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
