"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Lock } from "lucide-react"
import type { AssessmentResult, DomainScore, LifeDomain } from "@/types/assessment"
import SanctifiedLifeCircle from "@/components/assessment/sanctified-life-circle"
import DomainDetail from "@/components/assessment/domain-detail"

export default function ResultsPage() {
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [selectedDomain, setSelectedDomain] = useState<LifeDomain | null>(null)
  const [isPremium, setIsPremium] = useState(false)
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false)

  useEffect(() => {
    // Load results from localStorage
    const savedResult = localStorage.getItem("assessmentResult")
    if (savedResult) {
      setResult(JSON.parse(savedResult))
    }
  }, [])

  const handleDomainClick = (domain: LifeDomain) => {
    if (isPremium) {
      setSelectedDomain(domain)
    } else {
      setShowUpgradePrompt(true)
    }
  }

  const handleUpgrade = () => {
    setIsPremium(true)
    setShowUpgradePrompt(false)
  }

  const getSelectedDomainScore = (): DomainScore | undefined => {
    if (!result || !selectedDomain) return undefined
    return result.domainScores.find((score) => score.domain === selectedDomain)
  }

  const selectedDomainScore = getSelectedDomainScore()

  if (!result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p>Loading your results...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="py-4 md:py-6 px-4 md:px-8 border-b">
        <div className="max-w-5xl mx-auto w-full">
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

      <main className="flex-1 py-8 md:py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">Your Sanctified Life Results</h1>

          <div className="bg-blue-50 rounded-lg p-4 md:p-8 mb-8">
            <p className="text-center text-gray-700 mb-8">
              Click on any life domain to see detailed insights and personalized recommendations.
            </p>

            <SanctifiedLifeCircle domainScores={result.domainScores} onDomainClick={handleDomainClick} />
          </div>

          <div className="text-center mt-8 md:mt-12">
            <Link href="/">
              <Button className="bg-blue-primary hover:bg-blue-primary/90 text-white px-4 md:px-6 py-2">
                Return to Home
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <footer className="py-4 md:py-6 px-4 md:px-8 border-t">
        <div className="max-w-5xl mx-auto w-full">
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

      {/* Premium upgrade prompt */}
      {showUpgradePrompt && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-blue-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Unlock Premium Insights</h2>
              <p className="text-gray-600">
                Upgrade to see detailed analysis of each life domain, including imbalanced attributes, linked behaviors,
                and personalized recommendations.
              </p>
            </div>

            <div className="space-y-4">
              <Button className="w-full bg-blue-primary hover:bg-blue-primary/90" onClick={handleUpgrade}>
                Upgrade Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button variant="outline" className="w-full" onClick={() => setShowUpgradePrompt(false)}>
                Maybe Later
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Domain detail modal */}
      {selectedDomainScore && (
        <DomainDetail domainScore={selectedDomainScore} onClose={() => setSelectedDomain(null)} />
      )}
    </div>
  )
}
