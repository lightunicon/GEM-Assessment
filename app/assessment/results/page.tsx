"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { UserResponse, AssessmentResult, DomainScore, VirtueScore } from "@/types/assessment"
import { createAssessmentResult } from "@/utils/assessment-utils"
import { DOMAINS, DOMAIN_COLORS } from "@/data/questions"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import DomainCard from "@/components/assessment/domain-card"
import WellnessGauge from "@/components/assessment/wellness-gauge"
import PremiumInsightsSection from "@/components/assessment/premium-insights-section"
import { saveAssessmentResult, sendResultEmail } from "@/app/actions/assessment-actions"
import { toast } from "sonner"
import snippets from "@/snippets.json"

// Key for storing responses in localStorage
const STORAGE_KEY = "gem_assessment_responses"

export default function ResultsPage() {
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [isPremium, setIsPremium] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [userName, setUserName] = useState("Guest")
  const [resultsSaved, setResultsSaved] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    try {
      const userInfo = localStorage.getItem("gem_user_info")
      const storedUserId = localStorage.getItem("gem_user_id")
      
      if (userInfo) {
        const { name } = JSON.parse(userInfo)
        if (name) {
          setUserName(name)
        }
      }
      
      if (storedUserId) {
        setUserId(storedUserId)
      }
    } catch (error) {
      console.error("Error loading user info:", error)
    }
  }, [])

  const saveResultsToSupabase = async (assessmentResult: AssessmentResult) => {
    try {
      if (!userId) {
        console.log("User ID not found, skipping save to Supabase")
        return
      }

      const userInfoStr = localStorage.getItem("gem_user_info")
      if (!userInfoStr) {
        console.log("User info not found, skipping save to Supabase")
        return
      }

      const userInfo = JSON.parse(userInfoStr)
      console.log("User info retrieved:", { email: userInfo.email, name: userInfo.name })

      const emailSent = localStorage.getItem("gem_email_sent")
      if (emailSent === "true") {
        console.log("Email already sent, skipping...")
        return
      }

      console.log("Saving assessment result to Supabase...")
      const saveResult = await saveAssessmentResult(userId, assessmentResult)

      if (!saveResult.success) {
        throw new Error(saveResult.error || "Failed to save assessment result")
      }

      if (saveResult.resultId) {
        console.log("Assessment saved successfully, sending email...")
        const emailResult = await sendResultEmail(userInfo.email, userInfo.name, saveResult.resultId)
        
        if (emailResult.success) {
          console.log("Email sent successfully")
          localStorage.setItem("gem_email_sent", "true")
          toast.success("Your results have been saved and a link has been sent to your email")
        } else {
          console.error("Failed to send email:", emailResult.error)
          toast.error("Failed to send email. Please try again later.")
        }
      }

      setResultsSaved(true)
    } catch (error) {
      console.error("Error saving results:", error)
      toast.error("There was a problem saving your results")
    }
  }

  useEffect(() => {
    localStorage.setItem("gem_assessment_completed", "true")
    try {
      const savedResponses = localStorage.getItem(STORAGE_KEY)

      if (savedResponses) {
        const responses = JSON.parse(savedResponses) as UserResponse[]
        const assessmentResult = createAssessmentResult(responses)
        setResult(assessmentResult)
        localStorage.setItem("gem_assessment_result", JSON.stringify(assessmentResult))

        if (!resultsSaved && userId) {
          saveResultsToSupabase(assessmentResult)
        }
      } else {
        const defaultDomainScores: DomainScore[] = DOMAINS.map((domain) => ({
          domain,
          score: 3.0,
          color: DOMAIN_COLORS[domain],
        }))

        const sampleVirtues: VirtueScore[] = [
          { name: "Forgiveness", score: 10.0, domain: "Spiritual Practice" },
          { name: "Caring", score: 10.0, domain: "Relationships & Community" },
          { name: "Compassion", score: 9.6, domain: "Service & Contribution" },
          { name: "Detachment", score: 9.6, domain: "Spiritual Practice" },
          { name: "Fair-mindedness", score: 8.3, domain: "Relationships & Community" },
          { name: "Humility", score: 8.2, domain: "Growth & Learning" },
          { name: "Honesty", score: 8.0, domain: "Relationships & Community" },
          { name: "Intelligence", score: 7.9, domain: "Growth & Learning" },
          { name: "Joyfulness", score: 7.7, domain: "Health & Wellbeing" },
          { name: "Patience", score: 6.2, domain: "Relationships & Community" },
          { name: "Discipline", score: 6.2, domain: "Health & Wellbeing" },
          { name: "Courage", score: 5.6, domain: "Growth & Learning" },
          { name: "Gratitude", score: 5.6, domain: "Spiritual Practice" },
          { name: "Wisdom", score: 5.6, domain: "Purpose & Meaning" },
          { name: "Generosity", score: 5.6, domain: "Service & Contribution" },
          { name: "Mindfulness", score: 5.6, domain: "Spiritual Practice" },
          { name: "Perseverance", score: 4.1, domain: "Growth & Learning" },
          { name: "Empathy", score: 4.1, domain: "Relationships & Community" },
          { name: "Kindness", score: 4.1, domain: "Service & Contribution" },
          { name: "Balance", score: 3.7, domain: "Health & Wellbeing" },
          { name: "Focus", score: 3.2, domain: "Purpose & Meaning" },
          { name: "Resilience", score: 2.1, domain: "Health & Wellbeing" },
          { name: "Authenticity", score: 2.0, domain: "Purpose & Meaning" },
          { name: "Self-care", score: 1.8, domain: "Health & Wellbeing" },
        ]

        const result = {
          domainScores: defaultDomainScores,
          virtueScores: sampleVirtues,
          timestamp: new Date().toISOString(),
        }

        setResult(result)
        localStorage.setItem("gem_assessment_result", JSON.stringify(result))

        if (!resultsSaved && userId) {
          saveResultsToSupabase(result)
        }
      }
    } catch (error) {
      console.error("Error loading assessment results:", error)
      const fallbackDomainScores: DomainScore[] = DOMAINS.map((domain) => ({
        domain,
        score: 3.0,
        color: DOMAIN_COLORS[domain],
      }))

      const fallbackVirtues: VirtueScore[] = [
        { name: "Compassion", score: 6.0, domain: "Service & Contribution" },
        { name: "Patience", score: 6.0, domain: "Relationships & Community" },
        { name: "Discipline", score: 6.0, domain: "Health & Wellbeing" },
      ]

      const result = {
        domainScores: fallbackDomainScores,
        virtueScores: fallbackVirtues,
        timestamp: new Date().toISOString(),
      }

      setResult(result)
      localStorage.setItem("gem_assessment_result", JSON.stringify(result))
    } finally {
      setIsLoading(false)
    }
  }, [resultsSaved, userId])

  // Calculate average score
  const averageScore = result?.domainScores
    ? result.domainScores.reduce((sum, domain) => sum + domain.score, 0) / result.domainScores.length
    : 0

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
          <div className="w-20 h-20 relative">
            <div className="absolute inset-0 rounded-full border-t-4 border-pink-primary animate-spin"></div>
            <div className="absolute inset-0 rounded-full border-4 border-blue-100"></div>
          </div>
          <p className="mt-4 text-lg font-medium text-blue-primary">Preparing your insights...</p>
        </motion.div>
      </div>
    )
  }

  if (!result || !result.domainScores || !Array.isArray(result.domainScores)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center p-8 bg-white rounded-xl">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <p className="mb-4 text-lg font-medium">Unable to load your assessment results.</p>
          <Link href="/assessment">
            <Button className="bg-blue-primary hover:bg-blue-primary/90">Retake Assessment</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="py-4 px-4 md:px-8 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <Link href="/" className="flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
              alt="GEM - Growth Equilibrium Mapping"
              width={140}
              height={50}
              className="h-8 md:h-10 w-auto"
            />
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="mb-8">
          <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft size={18} className="mr-2" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left column - Main summary */}
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {userName.split(' ')[0]}, Your Overall score is {averageScore.toFixed(1)}
            </h1>
            <div className="text-gray-700 mb-8">
              {averageScore >= 4.0 ? (
                <>
                  <h2 className="text-xl font-bold mb-2">{snippets.overall.high.title}</h2>
                  <h3>{snippets.overall.high.body}</h3>
                </>
              ) : averageScore >= 3.0 ? (
                <>
                  <h2 className="text-xl font-bold mb-2">{snippets.overall.medium.title}</h2>
                  <h3>{snippets.overall.medium.body}</h3>
                </>
              ) : (
                <>
                  <h2 className="text-xl font-bold mb-2">{snippets.overall.low.title}</h2>
                  <h3>{snippets.overall.low.body}</h3>
                </>
              )}
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-bold mb-2">Why it matters:</h2>
              <p className="text-gray-700">
                Studies in positive psychology and neuroscience show that well-being is not the result of focusing on a
                single area, but rather the balance across key domains (Seligman, 2011; Fredrickson, 2009). A skewed
                growth pattern can lead to burnout, stagnation, or a sense of emptiness—even when you're "functioning
                well" in some areas. Balancing these domains enhances meaning, resilience, and the ability to navigate
                uncertainty.
              </p>
            </div>
          </div>

          {/* Right column - Circular visualization */}
          <div className="flex justify-center items-center">
            <WellnessGauge domainScores={result.domainScores} />
          </div>
        </div>

        {/* Domain cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {result.domainScores
            .slice() // Create a copy to avoid mutating the original array
            .reverse() // Reverse the order to start with "Spiritual Practice" and end with "Growth & Learning"
            .map((domain, index) => (
              <DomainCard key={domain.domain} domain={domain} index={index} />
            ))}
        </div>

        {/* Premium upgrade section */}
        <PremiumInsightsSection />
      </main>
    </div>
  )
}
