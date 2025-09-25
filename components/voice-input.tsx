"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Mic, MicOff, Volume2, Download, Loader2 } from "lucide-react"
import { marked } from "marked" // Import marked
import DOMPurify from "dompurify" // Import DOMPurify

export default function VoiceInput() {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [generatedContent, setGeneratedContent] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const recognitionRef = useRef<any>(null)

  const startListening = () => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      recognitionRef.current = new SpeechRecognition()

      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = "en-IN"

      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = ""
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript
          }
        }
        if (finalTranscript) {
          setTranscript((prev) => prev + finalTranscript)
        }
      }

      recognitionRef.current.start()
      setIsListening(true)
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const generateContent = async () => {
    if (!transcript.trim()) return

    setIsGenerating(true)
    try {
      const response = await fetch("/api/perplexity", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Teacher's request: "${transcript}"\n\nGenerate appropriate teaching content, story, or explanation based on this request. Make it engaging and suitable for Indian students in grades 1-12. Use simple English and include cultural references to rural India. Format your response using Markdown.`,
            },
          ],
          systemPrompt:
            "You are Sahayak AI, a teaching assistant for Indian classrooms. Create educational content that is culturally relevant to rural India. Use local examples, analogies from village life, and simple explanations suitable for multi-grade classrooms (Grades 1-12). Format your responses using Markdown.",
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        console.error("API Error:", data)
        throw new Error(data.error || `HTTP ${response.status}`)
      }

      if (data.error) {
        throw new Error(data.error)
      }

      setGeneratedContent(data.content || "No content generated. Please try again.")
    } catch (error) {
      console.error("Error generating content:", error)
      setGeneratedContent(
        `Sorry, there was an error: ${error instanceof Error ? error.message : "Unknown error"}. Please try again.`,
      )
    } finally {
      setIsGenerating(false)
    }
  }

  const speakContent = () => {
    if ("speechSynthesis" in window && generatedContent) {
      const utterance = new SpeechSynthesisUtterance(generatedContent)
      utterance.lang = "en-IN"
      speechSynthesis.speak(utterance)
    }
  }

  const downloadContent = () => {
    const element = document.createElement("a")
    const file = new Blob([generatedContent], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `sahayak-content-${Date.now()}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  // Function to render Markdown safely
  const renderMarkdown = (markdown: string) => {
    const html = marked.parse(markdown)
    const sanitizedHtml = DOMPurify.sanitize(html as string) // marked.parse can return string or Promise<string>
    return { __html: sanitizedHtml }
  }

  return (
    <div className="space-y-8">
      {/* Voice Input Card */}
      <Card className="shadow-professional-lg hover-lift dark:bg-gray-800 dark:border-gray-700 border-0 bg-white/90 backdrop-blur-md">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center gap-2 dark:text-white text-xl sm:text-2xl">
            <Mic className="h-6 w-6 sm:h-7 sm:w-7 text-rose-600 dark:text-rose-400" />
            Voice Content Generator
          </CardTitle>
          <CardDescription className="dark:text-gray-400 text-base leading-relaxed">
            Speak your teaching request and get instant educational content
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="flex items-center gap-6">
            <Button
              onClick={isListening ? stopListening : startListening}
              variant={isListening ? "destructive" : "default"}
              size="lg"
              className={`w-full sm:w-auto h-14 px-8 rounded-xl shadow-professional hover-lift ${isListening ? 'bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800' : 'bg-rose-600 hover:bg-rose-700 dark:bg-rose-700 dark:hover:bg-rose-800'}`}
            >
              {isListening ? (
                <>
                  <MicOff className="h-5 w-5 mr-2" />
                  Stop Listening
                </>
              ) : (
                <>
                  <Mic className="h-5 w-5 mr-2" />
                  Start Listening
                </>
              )}
            </Button>
            {isListening && (
              <Badge variant="secondary" className="animate-pulse px-4 py-2 rounded-xl bg-rose-100 dark:bg-rose-900 text-rose-800 dark:text-rose-200">
                🎤 Listening...
              </Badge>
            )}
          </div>

          {transcript && (
            <div className="space-y-4">
              <label className="text-sm font-semibold dark:text-gray-300 block">Your Voice Input:</label>
              <Textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Your voice input will appear here..."
                className="min-h-[120px] dark:bg-gray-700 dark:border-gray-600 dark:text-white text-base rounded-xl focus:ring-2 focus:ring-rose-500 dark:focus:ring-rose-400"
              />
              <Button onClick={generateContent} disabled={isGenerating} className="w-full sm:w-auto h-14 px-8 text-base font-semibold shadow-professional hover-lift rounded-xl bg-rose-600 hover:bg-rose-700 dark:bg-rose-700 dark:hover:bg-rose-800">
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate Teaching Content"
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Generated Content */}
      {generatedContent && (
        <Card className="shadow-professional-lg hover-lift dark:bg-gray-800 dark:border-gray-700 border-0 bg-white/90 backdrop-blur-md">
          <CardHeader className="pb-6">
            <CardTitle className="dark:text-white text-xl">Generated Teaching Content</CardTitle>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={speakContent}
                className="dark:border-gray-600 dark:text-gray-300 bg-transparent shadow-professional hover-lift rounded-xl border-2 hover:border-rose-300 dark:hover:border-rose-600"
              >
                <Volume2 className="h-5 w-5 mr-2" />
                Listen
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={downloadContent}
                className="dark:border-gray-600 dark:text-gray-300 bg-transparent shadow-professional hover-lift rounded-xl border-2 hover:border-rose-300 dark:hover:border-rose-600"
              >
                <Download className="h-5 w-5 mr-2" />
                Download
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div
              className="bg-gradient-to-r from-rose-50 via-pink-50 to-purple-50 dark:from-slate-800/30 dark:via-gray-800/30 dark:to-slate-800/30 p-6 rounded-xl border-l-4 border-rose-500 dark:border-pink-400 prose dark:prose-invert max-w-none text-base max-h-96 overflow-y-auto educational-prose"
              dangerouslySetInnerHTML={renderMarkdown(generatedContent)}
            />
          </CardContent>
        </Card>
      )}

      {/* Example Prompts */}
      <Card className="shadow-professional-lg hover-lift dark:bg-gray-800 dark:border-gray-700 border-0 bg-white/90 backdrop-blur-md">
        <CardHeader className="pb-6">
          <CardTitle className="dark:text-white text-xl">Example Voice Commands</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-4">
              <Badge variant="outline" className="dark:border-gray-600 dark:text-gray-300 px-4 py-2 rounded-xl border-2">
                Grade 1-5 (Primary)
              </Badge>
              <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400 leading-relaxed">
                <li>• "Tell a story about counting using village animals"</li>
                <li>• "Explain colors using flowers and fruits"</li>
                <li>• "Create a rhyme about family members"</li>
              </ul>
            </div>
            <div className="space-y-4">
              <Badge variant="outline" className="dark:border-gray-600 dark:text-gray-300 px-4 py-2 rounded-xl border-2">
                Grade 6-10 (Secondary)
              </Badge>
              <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400 leading-relaxed">
                <li>• "Explain photosynthesis using village farming examples"</li>
                <li>• "Create algebra problems using market scenarios"</li>
                <li>• "Explain Indian history using local monuments"</li>
              </ul>
            </div>
            <div className="space-y-4">
              <Badge variant="outline" className="dark:border-gray-600 dark:text-gray-300 px-4 py-2 rounded-xl border-2">
                Grade 11-12 (Higher Secondary)
              </Badge>
              <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400 leading-relaxed">
                <li>• "Explain calculus concepts for JEE preparation"</li>
                <li>• "Create chemistry problems for NEET exam"</li>
                <li>• "Discuss economic policies affecting rural India"</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
