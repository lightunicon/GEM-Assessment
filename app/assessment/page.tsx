"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { screeningQuestions, followupQuestions } from "@/data/questions"
import type { Question, UserResponse, Domain } from "@/types/assessment"
import { getDomainFollowupThreshold, calculateDomainScores } from "@/utils/assessment-utils"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/contexts/auth-context"
import { toast } from "sonner"

export default function AssessmentPage() {
  const router = useRouter()
  const { user, isLoading: authLoading, redirectToLogin } = useAuth()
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
  const [hasGoneBack, setHasGoneBack] = useState(false)
  const [userName, setUserName] = useState("")
  const [pageLoading, setPageLoading] = useState(true)

  // Check authentication and redirect if not logged in
  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        toast.error("Please log in to access the assessment")
        redirectToLogin()
      } else {
        // Set user name from Supabase user metadata if available
        if (user.user_metadata?.first_name) {
          setUserName(user.user_metadata.first_name)
        } else {
          // Fallback to email or id
          setUserName(user.email?.split("@")[0] || "User")
        }
        setPageLoading(false)
      }
    }
  }, [user, authLoading, redirectToLogin])

  // Handle completion of screening phase
  useEffect(() => {
    if (phase === "screen" && currentQuestion >= screeningQuestions.length) {
      // Calculate domain scores based on screening responses
      const domainScores = calculateDomainScores(responses)

      // Determine which domains need follow-up questions
      // Flag domains with scores <= 2 or >= 4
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

  const goToPreviousQuestion = () => {
    if (isTransitioning || (currentQuestion === 0 && phase === "screen")) return

    setIsTransitioning(true)
    setDirection(-1)
    setHasGoneBack(true)

    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    } else if (phase === "followup") {
      // Go back to screening phase if at first followup question
      setPhase("screen")
      setCurrentQuestion(screeningQuestions.length - 1)
    }

    setTimeout(() => {
      setIsTransitioning(false)
    }, 500)
  }

  const handleAnswer = (value: number) => {
    if (isTransitioning) return

    setIsTransitioning(true)
    setSelectedValue(value)
    setHasGoneBack(false)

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

    // Automatically move to next question after a short delay
    setTimeout(() => {
      setDirection(1)
      setCurrentQuestion(currentQuestion + 1)
      setIsTransitioning(false)
      setSelectedValue(null)
    }, 500)
  }

  const goToNextQuestion = () => {
    if (isTransitioning) return

    const currentQuestionObj =
      phase === "screen" ? screeningQuestions[currentQuestion] : followupQuestionsFiltered[currentQuestion]

    // Check if question has been answered
    const hasAnswered = responses.some((r) => r.questionId === currentQuestionObj.id)

    if (!hasAnswered) return // Don't proceed if question hasn't been answered

    setIsTransitioning(true)
    setDirection(1)
    setCurrentQuestion(currentQuestion + 1)
    setHasGoneBack(false)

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

  // Calculate progress based on answered questions
  const answeredQuestions = responses.length
  const progressPercentage = (answeredQuestions / totalQuestions) * 100
  const roundedPercentage = Math.round(progressPercentage)

  if (authLoading || pageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-blue-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Loading assessment...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="py-4 md:py-6 px-4 md:px-8 bg-white">
        <Link href="/" className="flex items-center">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
            alt="GEM - Growth Equilibrium Mapping"
            width={140}
            height={50}
            className="h-8 md:h-10 w-auto"
          />
        </Link>
        {userName && (
          <div className="absolute top-4 md:top-6 right-4 md:right-8">
            <p className="text-sm text-gray-600">
              Welcome, <span className="font-medium">{userName}</span>
            </p>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-8" ref={contentRef}>
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          {currentQuestionObj && (
            <motion.div
              key={currentQuestionObj.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 200 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -200 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full max-w-3xl flex flex-col items-center justify-center py-8 md:py-16"
            >
              <div className="text-center mb-16 md:mb-24 w-full">
                <h1 className="text-2xl md:text-3xl font-bold mb-8 md:mb-16">{currentQuestionObj.text}</h1>
              </div>

              <div className="w-full">
                <div className="relative">
                  {/* Line connecting circles */}
                  <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2"></div>

                  {/* Rating circles */}
                  <div className="flex justify-between relative">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const isSelected = currentResponse?.answer === value
                      return (
                        <button
                          key={value}
                          onClick={() => handleAnswer(value)}
                          disabled={isTransitioning}
                          className={`w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all ${
                            isSelected
                              ? "bg-blue-primary text-white"
                              : "bg-white border-2 border-gray-300 hover:border-blue-primary"
                          } ${isTransitioning ? "opacity-50 cursor-not-allowed" : ""}`}
                          aria-label={`Rate ${value} out of 5}`}
                        >
                          {isSelected && <span className="sr-only">Selected: </span>}
                        </button>
                      )
                    })}
                  </div>

                  {/* Labels */}
                  <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span className="text-center w-20 -ml-5">Not True</span>
                    <span className="text-center w-24">Sometimes True</span>
                    <span className="text-center w-16">Neutral</span>
                    <span className="text-center w-20">Mostly True</span>
                    <span className="text-center w-20 -mr-5">Always True</span>
                  </div>
                </div>
              </div>

              {/* Update the navigation buttons section in the JSX */}
              <div className="flex justify-center gap-8 mt-24">
                <Button
                  variant="outline"
                  className="rounded-full w-12 h-12 p-0"
                  onClick={goToPreviousQuestion}
                  disabled={isTransitioning || (currentQuestion === 0 && phase === "screen")}
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>

                {hasGoneBack && (
                  <Button
                    variant="outline"
                    className="rounded-full w-12 h-12 p-0"
                    onClick={goToNextQuestion}
                    disabled={isTransitioning || !currentResponse}
                  >
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-4 md:py-6 px-4 md:px-8 border-t">
        <div className="mx-auto w-full max-w-6xl">
          <div className="space-y-4">
            {/* Updated progress bar with percentage above and following progress */}
            <div className="relative pt-6">
              {/* Percentage text that follows the progress */}
              <motion.div
                className="absolute top-0 text-sm font-medium w-[150px]"
                initial={{ left: 0 }}
                animate={{ left: `${progressPercentage}%` }}
                transition={{ duration: 0.5 }}
                style={{
                  transform: "translateX(-50%)",
                }}
              >
                {roundedPercentage}% Complete
              </motion.div>

              {/* Progress bar */}
              <div className="relative h-0.5 bg-gray-200 w-full">
                <motion.div
                  className="absolute top-0 left-0 h-full bg-blue-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.5 }}
                ></motion.div>
              </div>
            </div>

            {/* Footer links */}
            <div className="flex justify-end gap-6 text-xs text-gray-500">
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
