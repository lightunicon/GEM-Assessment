"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { screeningQuestions, followupQuestions } from "@/data/questions"
import type { Question, UserResponse, Domain } from "@/types/assessment"
import { getDomainFollowupThreshold, calculateDomainScores } from "@/utils/assessment-utils"
import { motion, AnimatePresence } from "framer-motion"

export default function AssessmentPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [phase, setPhase] = useState<"screen" | "followup">("screen")
  const [responses, setResponses] = useState<UserResponse[]>([])
  const [questions, setQuestions] = useState<Question[]>(screeningQuestions)
  const [domainsNeedingFollowup, setDomainsNeedingFollowup] = useState<Domain[]>([])
  const [followupQuestionsFiltered, setFollowupQuestionsFiltered] = useState<Question[]>([])
  const [direction, setDirection] = useState(0) // -1 for left, 1 for right
  const [selectedValue, setSelectedValue] = useState<number | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Handle completion of screening phase
  useEffect(() => {
    if (phase === "screen" && currentQuestion >= screeningQuestions.length) {
      // Calculate domain scores based on screening responses
      const domainScores = calculateDomainScores(responses)

      // Determine which domains need follow-up questions
      const domainsForFollowup = domainScores
        .filter((score) => getDomainFollowupThreshold(score.score))
        .map((score) => score.domain)

      setDomainsNeedingFollowup(domainsForFollowup)

      // Filter follow-up questions for only the domains that need them
      const filteredFollowups = followupQuestions.filter((q) => domainsForFollowup.includes(q.domain))

      if (filteredFollowups.length > 0) {
        setFollowupQuestionsFiltered(filteredFollowups)
        setPhase("followup")
        setCurrentQuestion(0)
      } else {
        // If no follow-ups needed, proceed to results
        saveResponsesToLocalStorage()
        router.push("/assessment/results")
      }
    } else if (phase === "followup" && currentQuestion >= followupQuestionsFiltered.length) {
      // All questions completed, go to results
      saveResponsesToLocalStorage()
      router.push("/assessment/results")
    }
  }, [currentQuestion, phase, responses, router])

  // Reset scroll position when question changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTo(0, 0)
    }
  }, [currentQuestion, phase])

  const handleAnswer = (value: number) => {
    if (isTransitioning) return // Prevent multiple clicks during transition

    setIsTransitioning(true)
    const currentQuestionObj =
      phase === "screen" ? screeningQuestions[currentQuestion] : followupQuestionsFiltered[currentQuestion]

    // Update or add response
    const existingResponseIndex = responses.findIndex((r) => r.questionId === currentQuestionObj.id)

    if (existingResponseIndex >= 0) {
      const updatedResponses = [...responses]
      updatedResponses[existingResponseIndex].answer = value
      setResponses(updatedResponses)
    } else {
      setResponses([...responses, { questionId: currentQuestionObj.id, answer: value }])
    }

    // Immediately advance to next question
    setDirection(1)
    setCurrentQuestion(currentQuestion + 1)

    // Reset transition state after animation completes
    setTimeout(() => {
      setIsTransitioning(false)
    }, 500)
  }

  const goToPreviousQuestion = () => {
    if (isTransitioning) return

    setIsTransitioning(true)
    setDirection(-1)
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    } else if (phase === "followup") {
      // Go back to screening phase if at first followup question
      setPhase("screen")
      setCurrentQuestion(screeningQuestions.length - 1)
    }

    // Reset transition state after animation completes
    setTimeout(() => {
      setIsTransitioning(false)
    }, 500)
  }

  // Save responses to localStorage
  const saveResponsesToLocalStorage = () => {
    localStorage.setItem("assessmentResponses", JSON.stringify(responses))
  }

  const currentQuestionObj =
    phase === "screen" ? screeningQuestions[currentQuestion] : followupQuestionsFiltered[currentQuestion]

  const currentResponse = responses.find((r) => r.questionId === currentQuestionObj?.id)
  const totalQuestions =
    phase === "screen" ? screeningQuestions.length : screeningQuestions.length + followupQuestionsFiltered.length

  const questionNumber = phase === "screen" ? currentQuestion + 1 : screeningQuestions.length + currentQuestion + 1

  const progressPercentage = (questionNumber / totalQuestions) * 100

  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-4 md:py-6 px-4 md:px-8 bg-white shadow-sm">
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

      <main className="flex-1 flex flex-col overflow-hidden" ref={contentRef}>
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          {currentQuestionObj && (
            <motion.div
              key={currentQuestionObj.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 200 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -200 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex-1 flex flex-col items-center justify-center px-4 mx-auto w-full py-8 md:py-8"
            >
              <div className="text-center mb-8 w-full">
                <h1 className="text-xl md:text-3xl font-bold mb-8 md:mb-16">{currentQuestionObj.text}</h1>
              </div>

              <div className="w-full max-w-2xl mb-8 md:mb-16">
                {/* Percentage-based rating bar */}
                <div className="flex justify-between items-center mb-2 px-1 text-xs md:text-sm">
                  <span>Rarely True</span>
                  <span className="hidden md:inline">Occasionally True</span>
                  <span className="hidden md:inline">Fairly True</span>
                  <span className="hidden md:inline">Mostly True</span>
                  <span>Always True</span>
                </div>

                <div className="relative w-full h-12 bg-gray-200 rounded-full mb-2">
                  {/* Colored progress bar based on selected value */}
                  {currentResponse && (
                    <motion.div
                      className="absolute top-0 left-0 h-full bg-blue-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(currentResponse.answer / 5) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    ></motion.div>
                  )}

                  {/* Interactive buttons */}
                  <div className="absolute top-0 left-0 w-full h-full flex justify-between items-center px-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        onClick={() => handleAnswer(value)}
                        disabled={isTransitioning}
                        className={`w-8 h-8 md:w-10 md:h-10 rounded-full z-10 flex items-center justify-center transition-all ${
                          currentResponse?.answer === value
                            ? "bg-blue-primary text-white scale-110"
                            : "bg-white border-2 border-gray-300 hover:border-blue-primary"
                        } ${isTransitioning ? "opacity-50 cursor-not-allowed" : ""}`}
                        aria-label={`Rate ${value} out of 5`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Percentage labels */}
                <div className="flex justify-between items-center px-2 text-xs text-gray-500">
                  <span>20%</span>
                  <span>40%</span>
                  <span>60%</span>
                  <span>80%</span>
                  <span>100%</span>
                </div>
              </div>

              <div className="flex justify-center gap-4 mb-8">
                <Button
                  variant="outline"
                  className="rounded-full w-10 h-10 md:w-12 md:h-12 p-0"
                  onClick={goToPreviousQuestion}
                  disabled={isTransitioning || (currentQuestion === 0 && phase === "screen")}
                >
                  <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-4 md:py-6 px-4 md:px-8 bg-white border-t">
        <div className="mx-auto w-full">
          <div className="relative w-full h-2 bg-gray-200 mb-4 md:mb-8 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-teal-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5 }}
            ></motion.div>
          </div>
          <div className="flex justify-between items-center">
            <div className="text-sm font-medium">{Math.round(progressPercentage)}% Complete</div>
            <div className="flex gap-4 md:gap-6 text-xs md:text-sm text-gray-500">
              <Link href="/terms" className="hover:text-gray-700">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="hover:text-gray-700">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
