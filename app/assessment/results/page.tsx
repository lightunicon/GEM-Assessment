"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { UserResponse, AssessmentResult, DomainScore, VirtueScore } from "@/types/assessment"
import { createAssessmentResult } from "@/utils/assessment-utils"
import { DOMAINS, DOMAIN_COLORS, DOMAIN_DESCRIPTIONS } from "@/data/questions"
import { motion } from "framer-motion"
import VirtueProgressBar from "@/components/assessment/virtue-progress-bar"
import PremiumUpgradeModal from "@/components/assessment/premium-upgrade-modal"
import { ArrowLeft, ChevronDown, ChevronUp, Search, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// Import the useAuth hook at the top with other imports
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/components/ui/use-toast"

export default function ResultsPage() {
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [isPremium, setIsPremium] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  // Replace the useState for userName with:
  const { user, isLoading: authLoading, redirectToLogin } = useAuth()
  const [userName, setUserName] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredVirtues, setFilteredVirtues] = useState<VirtueScore[]>([])
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null)
  const [expandedDomains, setExpandedDomains] = useState<Record<string, boolean>>({})
  const { toast } = useToast()

  useEffect(() => {
    try {
      // Load responses from localStorage
      const savedResponses = localStorage.getItem("assessmentResponses")

      if (savedResponses) {
        const responses = JSON.parse(savedResponses) as UserResponse[]
        const assessmentResult = createAssessmentResult(responses)
        setResult(assessmentResult)
        setFilteredVirtues(assessmentResult.virtueScores)

        // Initialize all domains as collapsed
        const domains = assessmentResult.domainScores.reduce(
          (acc, domain) => {
            acc[domain.domain] = false
            return acc
          },
          {} as Record<string, boolean>,
        )
        setExpandedDomains(domains)
      } else {
        // If no responses found, create a default result with sample data
        const defaultDomainScores: DomainScore[] = DOMAINS.map((domain) => ({
          domain,
          score: Math.round((Math.random() * 4 + 1) * 10) / 10, // Random score between 1-5
          color: DOMAIN_COLORS[domain],
        }))

        // Create sample virtue scores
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
        setFilteredVirtues(sampleVirtues)

        // Initialize all domains as collapsed
        const domains = defaultDomainScores.reduce(
          (acc, domain) => {
            acc[domain.domain] = false
            return acc
          },
          {} as Record<string, boolean>,
        )
        setExpandedDomains(domains)
      }
    } catch (error) {
      console.error("Error loading assessment results:", error)
      // Create fallback data if there's an error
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
      setFilteredVirtues(fallbackVirtues)

      // Initialize all domains as collapsed
      const domains = fallbackDomainScores.reduce(
        (acc, domain) => {
          acc[domain.domain] = false
          return acc
        },
        {} as Record<string, boolean>,
      )
      setExpandedDomains(domains)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    // Filter virtues based on search term and selected domain
    if (result) {
      let filtered = result.virtueScores

      if (searchTerm) {
        filtered = filtered.filter((virtue) => virtue.name.toLowerCase().includes(searchTerm.toLowerCase()))
      }

      if (selectedDomain) {
        filtered = filtered.filter((virtue) => virtue.domain === selectedDomain)
      }

      setFilteredVirtues(filtered)
    }
  }, [searchTerm, selectedDomain, result])

  // Add this useEffect after the other useEffect hooks:
  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        toast.error("Please log in to view your results")
        redirectToLogin()
      } else {
        // Set user name from Supabase user metadata if available
        if (user.user_metadata?.first_name) {
          setUserName(user.user_metadata.first_name)
        } else {
          // Fallback to email or id
          setUserName(user.email?.split("@")[0] || "User")
        }
      }
    }
  }, [user, authLoading, redirectToLogin, toast])

  const handleUpgrade = () => {
    setIsPremium(true)
  }

  const handleDomainFilter = (domain: string | null) => {
    setSelectedDomain(domain === selectedDomain ? null : domain)
  }

  const toggleDomainExpand = (domain: string) => {
    setExpandedDomains((prev) => ({
      ...prev,
      [domain]: !prev[domain],
    }))
  }

  // Calculate average score
  const averageScore = result?.domainScores
    ? result.domainScores.reduce((sum, domain) => sum + domain.score, 0) / result.domainScores.length
    : 0

  // Group virtues by domain
  const virtuesByDomain =
    result?.virtueScores.reduce(
      (acc, virtue) => {
        if (!acc[virtue.domain]) {
          acc[virtue.domain] = []
        }
        acc[virtue.domain].push(virtue)
        return acc
      },
      {} as Record<string, VirtueScore[]>,
    ) || {}

  // Update the loading check to include authLoading:
  if (isLoading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50/30">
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50/30">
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
          <p className="mb-4 text-lg font-medium">Unable to load your assessment results.</p>
          <Link href="/assessment">
            <Button className="bg-blue-primary hover:bg-blue-primary/90">Retake Assessment</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50/30 to-purple-50/10">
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

      <main className="flex-1 py-8 md:py-12 px-4">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft size={18} className="mr-2" />
              <span>Back to Home</span>
            </Link>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex-grow md:text-center"
            >
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
                {userName}, here are your results
              </h1>
              <p className="mt-2 text-gray-600">Completed on {new Date().toLocaleDateString()}</p>
            </motion.div>
            <div className="md:w-[200px]"></div> {/* Spacer for alignment */}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            {/* Summary Card */}
            <motion.div
              className="lg:col-span-1 bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-4 text-white">
                <h2 className="text-xl font-bold">Summary</h2>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-gray-500">Average Domain Score</p>
                    <p className="text-3xl font-bold">{averageScore.toFixed(1)}</p>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                    <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
                      GEM
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="font-medium text-gray-700 mb-1">Top Domains</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {[...result.domainScores]
                        .sort((a, b) => b.score - a.score)
                        .slice(0, 3)
                        .map((domain, i) => (
                          <li key={i} className="flex justify-between">
                            <span>{domain.domain.split(" ")[0]}</span>
                            <span className="font-medium">{domain.score.toFixed(1)}</span>
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-medium text-gray-700 mb-1">Growth Areas</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {[...result.domainScores]
                        .sort((a, b) => a.score - b.score)
                        .slice(0, 3)
                        .map((domain, i) => (
                          <li key={i} className="flex justify-between">
                            <span>{domain.domain.split(" ")[0]}</span>
                            <span className="font-medium">{domain.score.toFixed(1)}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                {/* Domain filters */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <p className="font-medium text-gray-700 mb-2">Filter by Domain</p>
                  <div className="flex flex-wrap gap-2">
                    {result.domainScores.map((domain) => (
                      <button
                        key={domain.domain}
                        onClick={() => handleDomainFilter(domain.domain)}
                        className={`text-xs px-2 py-1 rounded-full transition-colors ${
                          selectedDomain === domain.domain
                            ? "text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                        style={{
                          backgroundColor: selectedDomain === domain.domain ? domain.color : undefined,
                        }}
                      >
                        {domain.domain.split(" ")[0]}
                      </button>
                    ))}
                    {selectedDomain && (
                      <button
                        onClick={() => setSelectedDomain(null)}
                        className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 hover:bg-red-200"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {!isPremium && (
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <Button
                      onClick={() => setShowUpgradeModal(true)}
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:opacity-90"
                      size="sm"
                    >
                      Get Full Analysis
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Main Results */}
            <motion.div
              className="lg:col-span-3 bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 border-b border-gray-100">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h2 className="text-xl font-bold text-gray-800">Your Life Domains</h2>

                  <div className="flex flex-col md:flex-row gap-2 md:items-center">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                      <Input
                        placeholder="Search virtues..."
                        className="pl-10 h-9 md:w-[200px] bg-white"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>

                    <Button variant="outline" size="sm" className="flex items-center gap-1 text-gray-600">
                      <SlidersHorizontal size={16} />
                      <span>Filter</span>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-4 md:p-6 max-h-[600px] overflow-y-auto custom-scrollbar">
                <Tabs defaultValue="domains" className="w-full">
                  <TabsList className="mb-4">
                    <TabsTrigger value="domains">Life Domains</TabsTrigger>
                    <TabsTrigger value="virtues">All Virtues</TabsTrigger>
                  </TabsList>

                  <TabsContent value="domains" className="space-y-4">
                    {result.domainScores
                      .sort((a, b) => b.score - a.score)
                      .map((domain, index) => (
                        <motion.div
                          key={domain.domain}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden"
                        >
                          <div
                            className="p-4 flex justify-between items-center cursor-pointer"
                            onClick={() => toggleDomainExpand(domain.domain)}
                            style={{ backgroundColor: `${domain.color}20` }}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                                style={{ backgroundColor: domain.color }}
                              >
                                <span className="text-xl font-bold">{domain.score.toFixed(1)}</span>
                              </div>
                              <div>
                                <h3 className="font-bold text-lg">{domain.domain}</h3>
                                <p className="text-sm text-gray-600">{DOMAIN_DESCRIPTIONS[domain.domain]}</p>
                              </div>
                            </div>
                            <button className="p-2 rounded-full hover:bg-black/5">
                              {expandedDomains[domain.domain] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </button>
                          </div>

                          {expandedDomains[domain.domain] && virtuesByDomain[domain.domain] && (
                            <div className="p-4 bg-gray-50">
                              <h4 className="font-medium text-sm text-gray-500 mb-3">Related Virtues</h4>
                              <div className="space-y-2">
                                {virtuesByDomain[domain.domain]
                                  .sort((a, b) => b.score - a.score)
                                  .map((virtue, virtueIndex) => (
                                    <VirtueProgressBar
                                      key={`${virtue.name}-${virtueIndex}`}
                                      name={virtue.name}
                                      score={virtue.score}
                                      delay={virtueIndex * 0.05}
                                      index={virtueIndex}
                                    />
                                  ))}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      ))}
                  </TabsContent>

                  <TabsContent value="virtues" className="space-y-1">
                    {filteredVirtues.map((virtue, index) => (
                      <VirtueProgressBar
                        key={`${virtue.name}-${index}`}
                        name={virtue.name}
                        score={virtue.score}
                        delay={index * 0.03}
                        index={index}
                      />
                    ))}

                    {filteredVirtues.length === 0 && (
                      <div className="text-center py-8 text-gray-500">No virtues match your search</div>
                    )}
                  </TabsContent>
                </Tabs>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 md:mt-12 flex justify-center">
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/assessment">
                <Button variant="outline" className="w-full sm:w-auto">
                  Retake Assessment
                </Button>
              </Link>
              <Link href="/">
                <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-90 text-white w-full sm:w-auto">
                  Explore Growth Plan
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="py-6 px-4 md:px-8 bg-white/80 backdrop-blur-sm border-t border-gray-100">
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} Growth Equilibrium Mapping. All rights reserved.
              </p>
            </div>
            <div className="flex gap-4 md:gap-6 text-xs md:text-sm text-gray-500">
              <Link href="/terms" className="hover:text-gray-700">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="hover:text-gray-700">
                Privacy Policy
              </Link>
              <Link href="/contact" className="hover:text-gray-700">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <PremiumUpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        onUpgrade={handleUpgrade}
      />
    </div>
  )
}
