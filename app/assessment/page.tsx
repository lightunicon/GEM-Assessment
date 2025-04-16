"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"

// Sample questions - in a real app, these would come from a database or API
const questions = [
  "I have strong emotional reactions to things I find beautiful.",
  "I find it easy to forgive others when they hurt me.",
  "I prefer to listen rather than speak in group settings.",
  "I notice small details that others often miss.",
  "I feel deeply connected to nature and the environment.",
  // More questions would be added here in a real implementation
]

// Fill in remaining questions to reach 80 total
const allQuestions = [
  ...questions,
  ...Array(75)
    .fill(0)
    .map((_, i) => `Sample question ${i + 6} for the assessment.`),
]

export default function AssessmentPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>(Array(80).fill(0))

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = value
    setAnswers(newAnswers)
  }

  const goToNextQuestion = () => {
    if (currentQuestion < 79) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const goToPreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const viewResults = () => {
    // In a real app, you would save the answers to a database here
    // For now, we'll just navigate to the results page
    router.push("/assessment/results")
  }

  const isLastQuestion = currentQuestion === 79
  const questionNumber = currentQuestion + 1
  const progressPercentage = (questionNumber / 80) * 100

  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-4 md:py-6 px-4 md:px-8">
        <Link href="/" className="flex items-center">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
            alt="GEM - Growth Equilibrium Mapping"
            width={140}
            height={50}
            className="h-8 md:h-10 w-auto"
          />
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 max-w-3xl mx-auto w-full">
        <div className="text-center mb-8">
          <div className="text-base md:text-lg font-medium mb-2">{questionNumber}/80</div>
          <h1 className="text-xl md:text-3xl font-bold mb-8 md:mb-16">{allQuestions[currentQuestion]}</h1>
        </div>

        <div className="w-full max-w-2xl">
          <div className="flex justify-between items-center mb-2 px-1 text-xs md:text-sm">
            <span>Rarely True</span>
            <span className="hidden md:inline">Occasionally True</span>
            <span className="hidden md:inline">Fairly True</span>
            <span className="hidden md:inline">Mostly True</span>
            <span>Always True</span>
          </div>

          <div className="flex justify-between items-center w-full mb-8 md:mb-16">
            {[1, 2, 3, 4, 5].map((value) => (
              <div key={value} className="flex flex-col items-center">
                <button
                  onClick={() => handleAnswer(value)}
                  className={`w-8 h-8 md:w-12 md:h-12 rounded-full border-2 ${
                    answers[currentQuestion] === value ? "border-blue-primary bg-blue-primary" : "border-gray-300"
                  } flex items-center justify-center`}
                  aria-label={`Rate ${value} out of 5`}
                >
                  {answers[currentQuestion] === value && (
                    <div className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-full"></div>
                  )}
                </button>
                {value < 5 && <div className="flex-1 h-0.5 bg-gray-300 w-10 md:w-16 hidden sm:block"></div>}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-4 mb-8 md:mb-16">
          <Button
            variant="outline"
            className="rounded-full w-10 h-10 md:w-12 md:h-12 p-0"
            onClick={goToPreviousQuestion}
            disabled={currentQuestion === 0}
          >
            <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
          </Button>

          {isLastQuestion ? (
            <Button
              className="rounded-full px-4 md:px-6 py-2 bg-blue-primary hover:bg-blue-primary/90"
              onClick={viewResults}
            >
              See Results
            </Button>
          ) : (
            <Button
              className="rounded-full w-10 h-10 md:w-12 md:h-12 p-0 bg-blue-primary hover:bg-blue-primary/90"
              onClick={goToNextQuestion}
              disabled={answers[currentQuestion] === 0}
            >
              <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
            </Button>
          )}
        </div>
      </main>

      <footer className="py-4 md:py-6 px-4 md:px-8">
        <div className="max-w-3xl mx-auto w-full">
          <div className="w-full h-1 bg-gray-200 mb-4 md:mb-8">
            <div className="h-full bg-teal-primary" style={{ width: `${progressPercentage}%` }}></div>
          </div>
          <div className="flex justify-end gap-4 md:gap-6 text-xs md:text-sm text-gray-500">
            <Link href="/terms" className="hover:text-gray-700">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="hover:text-gray-700">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
