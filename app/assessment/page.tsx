"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, HelpCircle } from "lucide-react"
import { screeningQuestions, getQuestionsForDomain } from "@/data/questions"
import type { Question, UserResponse, LifeDomain } from "@/types/assessment"
import { getDomainsNeedingFollowUp, generateAssessmentResult } from "@/utils/assessment-utils"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function AssessmentPage() {
  const router = useRouter()
  const [currentPhase, setCurrentPhase] = useState<"intro" | "screen" | "followup" | "complete">("intro")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [responses, setResponses] = useState<UserResponse[]>([])
  const [domainsNeedingFollowUp, setDomainsNeedingFollowUp] = useState<LifeDomain[]>([])
  const [currentFollowUpDomain, setCurrentFollowUpDomain] = useState<LifeDomain | null>(null)
  const [followUpQuestionsByDomain, setFollowUpQuestionsByDomain] = useState<Record<LifeDomain, Question[]>>(
    {} as Record<LifeDomain, Question[]>,
  )

  // Initialize follow-up questions by domain
  useEffect(() => {
    const domains: LifeDomain[] = [
      "Spiritual Practice",
      "Purpose & Meaning",
      "Service & Contribution",
      "Relationships & Community",
      "Health & Well-being",
      "Growth & Learning",
    ]

    const questionsByDomain: Record<LifeDomain, Question[]> = {} as Record<LifeDomain, Question[]>
    domains.forEach((domain) => {
      questionsByDomain[domain] = getQuestionsForDomain(domain, "followup")
    })

    setFollowUpQuestionsByDomain(questionsByDomain)
  }, [])

  const handleAnswer = (value: number) => {
    const newResponses = [...responses]

    if (currentPhase === "screen") {
      const questionId = screeningQuestions[currentQuestionIndex].id
      const existingIndex = newResponses.findIndex((r) => r.questionId === questionId)

      if (existingIndex >= 0) {
        newResponses[existingIndex].response = value
      } else {
        newResponses.push({ questionId, response: value })
      }
    } else if (currentPhase === "followup" && currentFollowUpDomain) {
      const domainQuestions = followUpQuestionsByDomain[currentFollowUpDomain]
      const questionId = domainQuestions[currentQuestionIndex].id
      const existingIndex = newResponses.findIndex((r) => r.questionId === questionId)

      if (existingIndex >= 0) {
        newResponses[existingIndex].response = value
      } else {
        newResponses.push({ questionId, response: value })
      }
    }

    setResponses(newResponses)
  }

  const goToNextQuestion = () => {
    if (currentPhase === "intro") {
      setCurrentPhase("screen")
      return
    }

    if (currentPhase === "screen") {
      if (currentQuestionIndex < screeningQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
      } else {
        // Finished screening questions, check which domains need follow-up
        const domains = getDomainsNeedingFollowUp(responses)
        setDomainsNeedingFollowUp(domains)

        if (domains.length > 0) {
          setCurrentPhase("followup")
          setCurrentFollowUpDomain(domains[0])
          setCurrentQuestionIndex(0)
        } else {
          setCurrentPhase("complete")
          // Save results and navigate to results page
          const result = generateAssessmentResult(responses)
          localStorage.setItem("assessmentResult", JSON.stringify(result))
          router.push("/assessment/results")
        }
      }
    } else if (currentPhase === "followup" && currentFollowUpDomain) {
      const domainQuestions = followUpQuestionsByDomain[currentFollowUpDomain]

      if (currentQuestionIndex < domainQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
      } else {
        // Finished follow-up questions for current domain
        const currentDomainIndex = domainsNeedingFollowUp.indexOf(currentFollowUpDomain)

        if (currentDomainIndex < domainsNeedingFollowUp.length - 1) {
          // Move to next domain that needs follow-up
          setCurrentFollowUpDomain(domainsNeedingFollowUp[currentDomainIndex + 1])
          setCurrentQuestionIndex(0)
        } else {
          // Finished all follow-up questions
          setCurrentPhase("complete")
          // Save results and navigate to results page
          const result = generateAssessmentResult(responses)
          localStorage.setItem("assessmentResult", JSON.stringify(result))
          router.push("/assessment/results")
        }
      }
    }
  }

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    } else if (currentPhase === "followup" && currentFollowUpDomain) {
      const currentDomainIndex = domainsNeedingFollowUp.indexOf(currentFollowUpDomain)

      if (currentDomainIndex > 0) {
        // Move to previous domain's last question
        const prevDomain = domainsNeedingFollowUp[currentDomainIndex - 1]
        setCurrentFollowUpDomain(prevDomain)
        const prevDomainQuestions = followUpQuestionsByDomain[prevDomain]
        setCurrentQuestionIndex(prevDomainQuestions.length - 1)
      } else {
        // Go back to screening questions
        setCurrentPhase("screen")
        setCurrentQuestionIndex(screeningQuestions.length - 1)
      }
    } else if (currentPhase === "screen" && currentQuestionIndex === 0) {
      setCurrentPhase("intro")
    }
  }

  const getCurrentQuestion = (): Question | null => {
    if (currentPhase === "screen") {
      return screeningQuestions[currentQuestionIndex]
    } else if (currentPhase === "followup" && currentFollowUpDomain) {
      const domainQuestions = followUpQuestionsByDomain[currentFollowUpDomain]
      return domainQuestions[currentQuestionIndex]
    }
    return null
  }

  const getCurrentQuestionNumber = (): number => {
    if (currentPhase === "screen") {
      return currentQuestionIndex + 1
    } else if (currentPhase === "followup" && currentFollowUpDomain) {
      // Calculate based on completed screening questions + current follow-up
      const completedScreening = screeningQuestions.length

      // Count completed follow-up domains
      let completedFollowUps = 0
      const currentDomainIndex = domainsNeedingFollowUp.indexOf(currentFollowUpDomain)

      for (let i = 0; i < currentDomainIndex; i++) {
        const domain = domainsNeedingFollowUp[i]
        completedFollowUps += followUpQuestionsByDomain[domain].length
      }

      return completedScreening + completedFollowUps + currentQuestionIndex + 1
    }
    return 0
  }

  const getTotalQuestions = (): number => {
    if (domainsNeedingFollowUp.length === 0) {
      return screeningQuestions.length
    } else {
      let followUpCount = 0
      domainsNeedingFollowUp.forEach((domain) => {
        followUpCount += followUpQuestionsByDomain[domain].length
      })
      return screeningQuestions.length + followUpCount
    }
  }

  const getProgressPercentage = (): number => {
    if (currentPhase === "intro") return 0
    if (currentPhase === "complete") return 100

    const current = getCurrentQuestionNumber()
    const total = getTotalQuestions()
    return (current / total) * 100
  }

  const currentQuestion = getCurrentQuestion()
  const currentResponse = currentQuestion
    ? responses.find((r) => r.questionId === currentQuestion.id)?.response
    : undefined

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
        {currentPhase === "intro" ? (
          <div className="text-center mb-8 bg-white p-8 rounded-lg shadow-sm max-w-2xl">
            <h1 className="text-2xl md:text-3xl font-bold mb-6">Welcome to the GEM Assessment</h1>
            <p className="mb-6 text-gray-700">
              We use words like 'spiritual practice' or 'service' to mean any regular routine or habit that helps you
              feel centered, connected, or helpful—whether that's prayer, meditation, journaling, community work, or
              something else. If a question doesn't apply, just pick 'Not sure.'
            </p>
            <p className="mb-8 text-gray-700">
              This assessment will help you discover your strengths and areas for growth across six life domains.
            </p>
            <Button
              className="rounded-full px-6 py-2 bg-blue-primary hover:bg-blue-primary/90"
              onClick={goToNextQuestion}
            >
              Begin Assessment
            </Button>
          </div>
        ) : currentPhase !== "complete" && currentQuestion ? (
          <>
            <div className="text-center mb-8">
              <div className="text-base md:text-lg font-medium mb-2">
                {getCurrentQuestionNumber()}/{getTotalQuestions()}
              </div>
              <div className="flex items-center justify-center mb-2">
                <h2 className="text-xl md:text-2xl font-bold mr-2">{currentQuestion.domain}</h2>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-5 w-5 text-gray-400" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">
                        {currentQuestion.phase === "screen"
                          ? "These questions help us understand your general patterns in this life domain."
                          : "These follow-up questions help us better understand specific aspects of this domain."}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <h1 className="text-xl md:text-3xl font-bold mb-8 md:mb-16">{currentQuestion.text}</h1>
            </div>

            {/* Rating scale section - moved to left with max-w-2xl */}
            <div className="max-w-2xl w-full mx-auto">
              <div className="grid grid-cols-6 gap-2 mb-2 text-xs md:text-sm">
                <div className="text-left">Rarely True</div>
                <div className="text-center hidden md:block">Occasionally True</div>
                <div className="text-center hidden md:block">Fairly True</div>
                <div className="text-center hidden md:block">Mostly True</div>
                <div className="text-center">Always True</div>
                <div className="text-right">N/A</div>
              </div>

              <div className="grid grid-cols-6 gap-2 mb-8 md:mb-16 relative">
                {[1, 2, 3, 4, 5, 6].map((value) => (
                  <div key={value} className="flex flex-col items-center">
                    <button
                      onClick={() => handleAnswer(value)}
                      className={`w-8 h-8 md:w-12 md:h-12 rounded-full border-2 ${
                        currentResponse === value ? "border-blue-primary bg-blue-primary" : "border-gray-300"
                      } flex items-center justify-center`}
                      aria-label={value === 6 ? "Not Applicable" : `Rate ${value} out of 5`}
                    >
                      {currentResponse === value && <div className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-full"></div>}
                      {value === 6 && <span className="text-xs md:text-sm">N/A</span>}
                    </button>
                  </div>
                ))}
                {/* Connecting lines */}
                <div className="absolute top-1/2 left-[8%] right-[8%] h-0.5 bg-gray-300 -z-10 transform -translate-y-1/2"></div>
              </div>
            </div>

            <div className="flex justify-center gap-4 mb-8 md:mb-16">
              <Button
                variant="outline"
                className="rounded-full w-10 h-10 md:w-12 md:h-12 p-0"
                onClick={goToPreviousQuestion}
                disabled={currentPhase === "screen" && currentQuestionIndex === 0 && currentPhase !== "intro"}
              >
                <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
              </Button>

              <Button
                className="rounded-full w-10 h-10 md:w-12 md:h-12 p-0 bg-blue-primary hover:bg-blue-primary/90"
                onClick={goToNextQuestion}
                disabled={currentResponse === undefined}
              >
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
            </div>
          </>
        ) : null}
      </main>

      <footer className="py-4 md:py-6 px-4 md:px-8">
        <div className="mx-auto w-full">
          <div className="w-full h-1 bg-gray-200 mb-4 md:mb-8">
            <div className="h-full bg-teal-primary" style={{ width: `${getProgressPercentage()}%` }}></div>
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
