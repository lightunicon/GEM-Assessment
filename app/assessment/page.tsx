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
import { motion } from "framer-motion"
// Import Swiper and modules
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, A11y } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

// Key for storing responses in localStorage
const STORAGE_KEY = "gem_assessment_responses"
// Add a new constant for the completion flag
const COMPLETION_FLAG = "gem_assessment_completed"

export default function AssessmentPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [phase, setPhase] = useState<"screen" | "followup">("screen")
  const [responses, setResponses] = useState<UserResponse[]>([])
  const [questions, setQuestions] = useState<Question[]>(screeningQuestions)
  const [domainsNeedingFollowup, setDomainsNeedingFollowup] = useState<Domain[]>([])
  const [followupQuestionsFiltered, setFollowupQuestionsFiltered] = useState<Question[]>([])
  const [selectedValue, setSelectedValue] = useState<number | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [hasGoneBack, setHasGoneBack] = useState(false)
  const [userName, setUserName] = useState("Guest")
  const [pageLoading, setPageLoading] = useState(true)

  // Swiper instance reference
  const swiperRef = useRef<any>(null)

  // Load any existing responses from localStorage when the component mounts
  // Update the useEffect that loads responses to check for the completion flag
  useEffect(() => {
    // Check if the user has completed the assessment previously
    const hasCompletedBefore = localStorage.getItem(COMPLETION_FLAG) === "true"

    // If they've completed it before, reset everything
    if (hasCompletedBefore) {
      // Clear the stored responses
      localStorage.removeItem(STORAGE_KEY)
      // Clear the completion flag
      localStorage.removeItem(COMPLETION_FLAG)
      // Clear the email sent flag
      localStorage.removeItem("gem_email_sent")
      // Reset state
      setResponses([])
      setCurrentQuestion(0)
      setPhase("screen")
      setDomainsNeedingFollowup([])
      setFollowupQuestionsFiltered([])
      setSelectedValue(null)
      setHasGoneBack(false)

      setPageLoading(false)
      return
    }

    // Original code for loading saved responses
    try {
      const savedResponses = localStorage.getItem(STORAGE_KEY)
      if (savedResponses) {
        setResponses(JSON.parse(savedResponses))
      }
    } catch (error) {
      console.error("Error loading saved responses:", error)
    }

    setPageLoading(false)
  }, [])

  // Save responses to localStorage whenever they change
  useEffect(() => {
    if (responses.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(responses))
    }
  }, [responses])

  const saveResponsesToLocalStorage = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(responses))
  }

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
        // Reset swiper to first slide when changing phases
        if (swiperRef.current) {
          swiperRef.current.slideTo(0)
        }
      } else {
        // If no follow-ups needed, proceed to completion form
        saveResponsesToLocalStorage()
        router.push("/assessment/complete")
      }
    } else if (phase === "followup" && currentQuestion >= followupQuestionsFiltered.length) {
      // All questions completed, go to the completion form
      router.push("/assessment/complete")
    }
  }, [currentQuestion, phase, responses, router])

  // Handle going to previous question
  const goToPreviousQuestion = () => {
    if (isTransitioning || (currentQuestion === 0 && phase === "screen")) return

    setIsTransitioning(true)
    setHasGoneBack(true)

    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      if (swiperRef.current) {
        swiperRef.current.slidePrev()
      }
    } else if (phase === "followup") {
      // Go back to screening phase if at first followup question
      setPhase("screen")
      setCurrentQuestion(screeningQuestions.length - 1)
      // When switching back to screening phase, need to reset the swiper
      if (swiperRef.current) {
        setTimeout(() => {
          swiperRef.current.slideTo(screeningQuestions.length - 1)
        }, 0)
      }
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
      if (swiperRef.current) {
        swiperRef.current.slideNext()
      }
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
    setHasGoneBack(false)

    if (swiperRef.current) {
      swiperRef.current.slideNext()
    }
    setCurrentQuestion(currentQuestion + 1)

    setTimeout(() => {
      setIsTransitioning(false)
    }, 500)
  }

  // Handle Swiper slide change
  const handleSlideChange = (swiper: any) => {
    if (!isTransitioning) {
      setCurrentQuestion(swiper.activeIndex)
    }
  }

  // Prepare current questions array based on phase
  const currentQuestions = phase === "screen" ? screeningQuestions : followupQuestionsFiltered

  const currentQuestionObj = currentQuestions[currentQuestion]
  const currentResponse = responses.find((r) => r.questionId === currentQuestionObj?.id)
  const totalQuestions =
    phase === "screen" ? screeningQuestions.length : screeningQuestions.length + followupQuestionsFiltered.length

  const questionNumber = phase === "screen" ? currentQuestion + 1 : screeningQuestions.length + currentQuestion + 1

  // Calculate progress based on answered questions
  const answeredQuestions = responses.length
  const progressPercentage = (answeredQuestions / totalQuestions) * 100
  const roundedPercentage = Math.round(progressPercentage)

  if (pageLoading) {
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
    <div className="h-screen max-h-screen flex flex-col bg-white">
      <header className="py-3 px-4 sm:py-4 sm:px-6 md:px-8 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <Link href="/" className="flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
              alt="GEM - Growth Equilibrium Mapping"
              width={140}
              height={50}
              className="h-6 sm:h-8 md:h-10 w-auto"
              priority
            />
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-3 sm:px-4 md:px-8">
        <div className="w-full max-w-3xl">
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            spaceBetween={30}
            slidesPerView={1}
            allowTouchMove={false}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={handleSlideChange}
            className="py-4 sm:py-8 md:py-16"
          >
            {currentQuestions.map((question, index) => (
              <SwiperSlide key={question.id}>
                <div className="w-full flex flex-col items-center justify-center px-2 sm:px-4 md:px-0">
                  <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-24 w-full">
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 md:mb-16 px-2">{question.text}</h1>
                  </div>

                  <div className="w-full max-w-full">
                    <div className="relative">
                      {/* Line connecting circles */}
                      <div className="absolute top-5 left-2 sm:left-5 right-2 sm:right-5 h-0.5 bg-gray-200 -translate-y-1/2"></div>

                      {/* Rating circles */}
                      <div className="flex justify-between relative px-2 sm:px-5">
                        {[1, 2, 3, 4, 5].map((value) => {
                          const isSelected = responses.find((r) => r.questionId === question.id)?.answer === value
                          return (
                            <button
                              key={value}
                              onClick={() => handleAnswer(value)}
                              disabled={isTransitioning}
                              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center z-10 transition-all ${
                                isSelected
                                  ? "bg-blue-primary text-white"
                                  : "bg-white border-2 border-gray-300 hover:border-blue-primary"
                              } ${isTransitioning ? "opacity-100 cursor-not-allowed" : ""}`}
                              aria-label={`Rate ${value} out of 5}`}
                            >
                              {isSelected && <span className="sr-only">Selected: </span>}
                            </button>
                          )
                        })}
                      </div>

                      {/* Labels */}
                      <div className="flex justify-between mt-2 text-xs sm:text-sm text-gray-600 w-full text-center">
                        <span className="text-center w-16 sm:w-20">Not True</span>
                        <span className="text-center w-16 sm:w-20">Sometimes True</span>
                        <span className="text-center w-16 sm:w-20">Neutral</span>
                        <span className="text-center w-16 sm:w-20">Mostly True</span>
                        <span className="text-center w-16 sm:w-20">Always True</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation buttons */}
          <div className="flex justify-center gap-4 sm:gap-8 mt-4 sm:mt-8">
            <Button
              variant="outline"
              className="rounded-full w-10 h-10 sm:w-12 sm:h-12 p-0"
              onClick={goToPreviousQuestion}
              disabled={isTransitioning || (currentQuestion === 0 && phase === "screen")}
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>

            <Button
              variant="outline"
              className="rounded-full w-10 h-10 sm:w-12 sm:h-12 p-0"
              onClick={goToNextQuestion}
              disabled={isTransitioning || !currentResponse}
            >
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </div>
        </div>
      </main>

      <footer className="py-3 sm:py-4 md:py-6 px-3 sm:px-4 md:px-8 border-t">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-[60px]">
          <div className="space-y-3 sm:space-y-4">
            {/* Progress bar with percentage */}
            <div className="relative pt-4 sm:pt-6">
              {/* Percentage text */}
              <motion.div
                className="absolute top-0 text-xs sm:text-sm font-medium w-[120px] sm:w-[150px]"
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
                  className="absolute top-0 left-0 h-full bg-teal-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.5 }}
                ></motion.div>
              </div>
            </div>

            {/* Footer links */}
            <div className="flex justify-end gap-4 sm:gap-6 text-[10px] sm:text-xs text-gray-500">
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
