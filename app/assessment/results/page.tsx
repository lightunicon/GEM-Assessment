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
// Import the server actions at the top
import { saveAssessmentResult, sendResultEmail } from "@/app/actions/assessment-actions"
import { toast } from "sonner"

// Key for storing responses in localStorage
const STORAGE_KEY = "gem_assessment_responses"

export default function ResultsPage() {
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [resultsSaved, setResultsSaved] = useState(false)

  // Single function to handle saving results and sending email
  const saveResultsToSupabase = async (assessmentResult: AssessmentResult) => {
    try {
      // Get user ID from localStorage
      const userId = localStorage.getItem("gem_user_id")
      if (!userId) {
        console.error("User ID not found in localStorage")
        return
      }

      // Get user info
      const userInfoStr = localStorage.getItem("gem_user_info")
      if (!userInfoStr) {
        console.error("User info not found in localStorage")
        return
      }

      const userInfo = JSON.parse(userInfoStr)

      // Check if results have already been saved
      if (resultsSaved) {
        console.log("Results already saved, skipping...")
        return
      }

      // Save assessment result to Supabase
      const saveResult = await saveAssessmentResult(userId, assessmentResult)

      if (!saveResult.success) {
        throw new Error(saveResult.error || "Failed to save assessment result")
      }

      // Check if email has already been sent
      const emailSent = localStorage.getItem("gem_email_sent")
      if (emailSent !== "true") {
        // Send email with the result link
        const emailResult = await sendResultEmail(userInfo.email, userInfo.name, saveResult.resultId)
        
        if (emailResult.success) {
          // Mark email as sent in localStorage
          localStorage.setItem("gem_email_sent", "true")
          toast.success("Your results have been saved and a link has been sent to your email")
        } else {
          toast.error("Failed to send email. Please try again later.")
        }
      }

      // Mark results as saved
      setResultsSaved(true)
    } catch (error) {
      console.error("Error saving results:", error)
      toast.error("There was a problem saving your results")
    }
  }

  // Single useEffect to handle loading and saving results
  useEffect(() => {
    const loadAndSaveResults = async () => {
      setIsLoading(true)
      try {
        // Set a flag in localStorage to indicate the assessment has been completed
        localStorage.setItem("gem_assessment_completed", "true")
        
        // Load responses from localStorage
        const savedResponses = localStorage.getItem(STORAGE_KEY)
        let assessmentResult: AssessmentResult

        if (savedResponses) {
          const responses = JSON.parse(savedResponses) as UserResponse[]
          assessmentResult = createAssessmentResult(responses)
        } else {
          // Create default result if no responses found
          const defaultDomainScores: DomainScore[] = DOMAINS.map((domain) => ({
            domain,
            score: 3.0,
            color: DOMAIN_COLORS[domain],
          }))

          const defaultVirtues: VirtueScore[] = [
            { name: "Compassion", score: 6.0, domain: "Service & Contribution" },
            { name: "Patience", score: 6.0, domain: "Relationships & Community" },
            { name: "Discipline", score: 6.0, domain: "Health & Wellbeing" },
          ]

          assessmentResult = {
            domainScores: defaultDomainScores,
            virtueScores: defaultVirtues,
            timestamp: new Date().toISOString(),
          }
        }

        // Set the result in state
        setResult(assessmentResult)

        // Store the result in localStorage
        localStorage.setItem("gem_assessment_result", JSON.stringify(assessmentResult))

        // Save results to Supabase if not already saved
        if (!resultsSaved) {
          await saveResultsToSupabase(assessmentResult)
        }
      } catch (error) {
        console.error("Error loading assessment results:", error)
        toast.error("There was a problem loading your results")
      } finally {
        setIsLoading(false)
      }
    }

    loadAndSaveResults()
  }, [resultsSaved])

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
              {result.domainScores[0].domain}, Your Overall score is {averageScore.toFixed(1)}
            </h1>
            <p className="text-gray-700 mb-8">
              Your Growth Equilibrium Map reveals how your current habits and mindset are shaping your personal
              ecosystem. High scores in Relationships, Health, and Learning show strong external integration and
              self-regulation. Lower scores in Spiritual Practice, Purpose, and Service suggest gaps in internal
              coherence and broader impact.
            </p>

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
