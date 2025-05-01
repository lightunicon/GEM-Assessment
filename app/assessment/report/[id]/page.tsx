"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import type { AssessmentResult } from "@/types/assessment"
import { motion } from "framer-motion"
import DomainCard from "@/components/assessment/domain-card"
import WellnessGauge from "@/components/assessment/wellness-gauge"
import PremiumInsightsSection from "@/components/assessment/premium-insights-section"
import snippets from "@/snippets.json"


export default function ReportPage() {
  const params = useParams()
  const reportId = params.id as string
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [userName, setUserName] = useState("User")

  useEffect(() => {
    async function fetchReport() {
      try {
        const supabase = createClientComponentClient()

        // Fetch assessment result by ID
        const { data: resultData, error: resultError } = await supabase
          .from("assessment_results")
          .select("*, users(*)")
          .eq("id", reportId)
          .single()

        if (resultError) throw resultError

        if (resultData) {
          setResult(resultData.result_data as AssessmentResult)
          setUserName(resultData.users?.name || "User")
        } else {
          setError("Report not found")
        }
      } catch (err) {
        console.error("Error fetching report:", err)
        setError("Failed to load the report")
      } finally {
        setLoading(false)
      }
    }

    fetchReport()
  }, [reportId])

  // Calculate average score
  const averageScore = result?.domainScores
    ? result.domainScores.reduce((sum, domain) => sum + domain.score, 0) / result.domainScores.length
    : 0

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
          <div className="w-20 h-20 relative">
            <div className="absolute inset-0 rounded-full border-t-4 border-pink-primary animate-spin"></div>
            <div className="absolute inset-0 rounded-full border-4 border-blue-100"></div>
          </div>
          <p className="mt-4 text-lg font-medium text-blue-primary">Loading your insights...</p>
        </motion.div>
      </div>
    )
  }

  if (error || !result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center p-8 bg-white rounded-xl shadow-lg">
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
          <p className="mb-4 text-lg font-medium">{error || "Unable to load your assessment results."}</p>
          <Link href="/">
            <Button className="bg-blue-primary hover:bg-blue-primary/90">Return to Home</Button>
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
            <p className="text-gray-700 mb-8">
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
            .slice()
            .reverse()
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
