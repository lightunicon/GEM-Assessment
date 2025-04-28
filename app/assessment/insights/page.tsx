"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, Search } from "lucide-react"
import { motion } from "framer-motion"
import type { VirtueScore, AssessmentResult } from "@/types/assessment"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { jsPDF } from "jspdf"
import "jspdf-autotable"
import { toast } from "sonner"

// Define all domains
const DOMAINS = [
  "Spiritual Practice",
  "Purpose & Meaning",
  "Service & Contribution",
  "Human Connection",
  "Health & Wellbeing",
  "Growth & Learning",
]

export default function InsightsPage() {
  const [virtueScores, setVirtueScores] = useState<VirtueScore[]>([])
  const [filteredScores, setFilteredScores] = useState<VirtueScore[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [userName, setUserName] = useState("Guest")
  const [domainScores, setDomainScores] = useState<any[]>([])
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)

  useEffect(() => {
    // Try to get user info from localStorage
    try {
      const userInfo = localStorage.getItem("gem_user_info")
      if (userInfo) {
        const { name } = JSON.parse(userInfo)
        if (name) {
          setUserName(name)
          return
        }
      }
    } catch (error) {
      console.error("Error loading user info:", error)
    }

    // Fallback to default name
    setUserName("Guest")
  }, [])

  useEffect(() => {
    try {
      // Try to load assessment result from localStorage
      const savedResult = localStorage.getItem("gem_assessment_result")

      if (savedResult) {
        const result = JSON.parse(savedResult) as AssessmentResult
        if (result.virtueScores && Array.isArray(result.virtueScores)) {
          setVirtueScores(result.virtueScores)
          setFilteredScores(result.virtueScores)

          // Also store domain scores for the PDF report
          if (result.domainScores) {
            setDomainScores(result.domainScores)
          }

          setIsLoading(false)
          return
        }
      }

      // If no valid result found, generate random scores
      const scores = generateVirtueScores()
      setVirtueScores(scores)
      setFilteredScores(scores)

      // Generate random domain scores
      const randomDomainScores = DOMAINS.map((domain) => ({
        domain,
        score: Math.round((Math.random() * 9 + 1) * 10) / 10,
        color: getRandomColor(),
      }))
      setDomainScores(randomDomainScores)
    } catch (error) {
      console.error("Error loading virtue scores:", error)
      // Create fallback data if there's an error
      const fallbackVirtues: VirtueScore[] = [
        { name: "Compassion", score: 6.0, domain: "Service & Contribution" },
        { name: "Patience", score: 6.0, domain: "Human Connection" },
        { name: "Discipline", score: 6.0, domain: "Health & Wellbeing" },
      ]

      setVirtueScores(fallbackVirtues)
      setFilteredScores(fallbackVirtues)

      // Fallback domain scores
      const fallbackDomainScores = DOMAINS.map((domain) => ({
        domain,
        score: 5.0,
        color: "#3d93d4",
      }))
      setDomainScores(fallbackDomainScores)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Generate random scores for all 58 virtues
  const generateVirtueScores = () => {
    const virtues = [
      "Assertiveness",
      "Authenticity",
      "Beauty",
      "Caring",
      "Charity",
      "Cleanliness",
      "Commitment",
      "Compassion",
      "Confidence",
      "Consideration",
      "Contentment",
      "Cooperation",
      "Courage",
      "Courtesy",
      "Creativity",
      "Detachment",
      "Diligence",
      "Enthusiasm",
      "Excellence",
      "Faithfulness",
      "Flexibility",
      "Forbearance",
      "Forgiveness",
      "Friendliness",
      "Generosity",
      "Gentleness",
      "Grace",
      "Gratitude",
      "Helpfulness",
      "Honesty",
      "Honor",
      "Hope",
      "Humility",
      "Idealism",
      "Integrity",
      "Joyfulness",
      "Justice",
      "Kindness",
      "Love",
      "Loyalty",
      "Mercy",
      "Modesty",
      "Moderation",
      "Obedience",
      "Orderliness",
      "Patience",
      "Peacefulness",
      "Perseverance",
      "Purity",
      "Purposefulness",
      "Reliability",
      "Respect",
      "Responsibility",
      "Reverence",
      "Self-discipline",
      "Service",
      "Tact",
      "Thankfulness",
    ]

    // Map virtues to domains (for demonstration purposes)
    const domainMapping: Record<string, string> = {
      Assertiveness: "Growth & Learning",
      Authenticity: "Purpose & Meaning",
      Beauty: "Spiritual Practice",
      Caring: "Human Connection",
      Charity: "Service & Contribution",
      Cleanliness: "Health & Wellbeing",
      Commitment: "Purpose & Meaning",
      Compassion: "Human Connection",
      Confidence: "Growth & Learning",
      Consideration: "Human Connection",
      Contentment: "Spiritual Practice",
      Cooperation: "Human Connection",
      Courage: "Growth & Learning",
      Courtesy: "Human Connection",
      Creativity: "Growth & Learning",
      Detachment: "Spiritual Practice",
      Diligence: "Growth & Learning",
      Enthusiasm: "Health & Wellbeing",
      Excellence: "Growth & Learning",
      Faithfulness: "Spiritual Practice",
      Flexibility: "Growth & Learning",
      Forbearance: "Spiritual Practice",
      Forgiveness: "Spiritual Practice",
      Friendliness: "Human Connection",
      Generosity: "Service & Contribution",
      Gentleness: "Human Connection",
      Grace: "Spiritual Practice",
      Gratitude: "Spiritual Practice",
      Helpfulness: "Service & Contribution",
      Honesty: "Human Connection",
      Honor: "Purpose & Meaning",
      Hope: "Spiritual Practice",
      Humility: "Spiritual Practice",
      Idealism: "Purpose & Meaning",
      Integrity: "Purpose & Meaning",
      Joyfulness: "Health & Wellbeing",
      Justice: "Service & Contribution",
      Kindness: "Human Connection",
      Love: "Human Connection",
      Loyalty: "Human Connection",
      Mercy: "Spiritual Practice",
      Modesty: "Spiritual Practice",
      Moderation: "Health & Wellbeing",
      Obedience: "Service & Contribution",
      Orderliness: "Health & Wellbeing",
      Patience: "Human Connection",
      Peacefulness: "Spiritual Practice",
      Perseverance: "Growth & Learning",
      Purity: "Spiritual Practice",
      Purposefulness: "Purpose & Meaning",
      Reliability: "Human Connection",
      Respect: "Human Connection",
      Responsibility: "Service & Contribution",
      Reverence: "Spiritual Practice",
      "Self-discipline": "Health & Wellbeing",
      Service: "Service & Contribution",
      Tact: "Human Connection",
      Thankfulness: "Spiritual Practice",
    }

    // In the generateVirtueScores function, update to use 0-5 scale
    // Generate scores for each virtue (between 0.0 and 5.0)
    return virtues
      .map((virtue) => {
        // Generate a random score with one decimal place between 0 and 5
        const score = Math.round((Math.random() * 4.9 + 0.1) * 10) / 10
        return {
          name: virtue,
          score,
          domain: domainMapping[virtue] || DOMAINS[Math.floor(Math.random() * DOMAINS.length)],
        }
      })
      .sort((a, b) => b.score - a.score) // Sort by score descending
  }

  // Filter virtues based on search query and active tab
  useEffect(() => {
    let filtered = [...virtueScores]

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter((virtue) => virtue.name.toLowerCase().includes(searchQuery.toLowerCase()))
    }

    // Filter by domain tab
    if (activeTab !== "all") {
      filtered = filtered.filter((virtue) => virtue.domain === activeTab)
    }

    setFilteredScores(filtered)
  }, [searchQuery, activeTab, virtueScores])

  // Get color based on score
  const getScoreColor = (score: number) => {
    return "#ff03bc" // Pink primary
  }

  // Get random color for domain scores
  const getRandomColor = () => {
    const colors = ["#3d93d4", "#3ac1bf", "#b64ff6", "#e958bb", "#f27364", "#eac305"]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  const handleTabChange = (value: string) => {
    setActiveTab(value)
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  // Function to generate and download PDF report
  const generatePDF = async () => {
    try {
      setIsGeneratingPDF(true)

      // Create a new PDF document
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      })

      // Add title
      doc.setFontSize(24)
      doc.setTextColor(0, 0, 0)
      doc.text(`GEM Assessment Report for ${userName}`, 20, 20)

      // Add date
      doc.setFontSize(12)
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30)

      // Add description
      doc.setFontSize(12)
      doc.text("This report provides a detailed analysis of your virtue scores across six life domains.", 20, 40)

      // Add domain scores section
      doc.setFontSize(16)
      doc.text("Domain Scores", 20, 55)

      // Create domain scores table
      const domainData = domainScores.map((domain) => [domain.domain, domain.score.toFixed(1)])

      // @ts-ignore - jspdf-autotable types are not included
      doc.autoTable({
        startY: 60,
        head: [["Domain", "Score"]],
        body: domainData,
        theme: "striped",
        headStyles: { fillColor: [0, 98, 255] },
      })

      // Add virtue scores section
      doc.setFontSize(16)
      // @ts-ignore - jspdf-autotable types are not included
      doc.text("Virtue Scores", 20, doc.autoTable.previous.finalY + 15)

      // Group virtues by domain
      const virtuesByDomain: Record<string, VirtueScore[]> = {}
      DOMAINS.forEach((domain) => {
        virtuesByDomain[domain] = virtueScores.filter((virtue) => virtue.domain === domain)
      })

      let yPosition = doc.autoTable.previous.finalY + 20

      // Create tables for each domain
      for (const domain of DOMAINS) {
        const domainVirtues = virtuesByDomain[domain]
        if (domainVirtues.length > 0) {
          // Check if we need a new page
          if (yPosition > 250) {
            doc.addPage()
            yPosition = 20
          }

          doc.setFontSize(14)
          doc.text(domain, 20, yPosition)

          const virtueData = domainVirtues.map((virtue) => [virtue.name, virtue.score.toFixed(1)])

          // @ts-ignore - jspdf-autotable types are not included
          doc.autoTable({
            startY: yPosition + 5,
            head: [["Virtue", "Score"]],
            body: virtueData,
            theme: "grid",
            headStyles: { fillColor: [255, 3, 188] },
          })

          // @ts-ignore - jspdf-autotable types are not included
          yPosition = doc.autoTable.previous.finalY + 15
        }
      }

      // Add recommendations section
      if (yPosition > 230) {
        doc.addPage()
        yPosition = 20
      }

      doc.setFontSize(16)
      doc.text("Recommendations", 20, yPosition)

      yPosition += 10
      doc.setFontSize(12)

      // Get top 3 and bottom 3 virtues
      const topVirtues = [...virtueScores].sort((a, b) => b.score - a.score).slice(0, 3)
      const bottomVirtues = [...virtueScores].sort((a, b) => a.score - b.score).slice(0, 3)

      doc.text("Your Strengths:", 20, yPosition)
      yPosition += 7

      topVirtues.forEach((virtue) => {
        doc.text(`• ${virtue.name} (${virtue.score.toFixed(1)}) - Continue to nurture this virtue.`, 25, yPosition)
        yPosition += 7
      })

      yPosition += 5
      doc.text("Areas for Growth:", 20, yPosition)
      yPosition += 7

      bottomVirtues.forEach((virtue) => {
        doc.text(
          `• ${virtue.name} (${virtue.score.toFixed(1)}) - Consider practices to develop this virtue.`,
          25,
          yPosition,
        )
        yPosition += 7
      })

      // Add footer
      const pageCount = doc.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setFontSize(10)
        doc.text(`GEM Assessment - Page ${i} of ${pageCount}`, 20, 290)
        doc.text("© 2025 My GEM Test. All rights reserved.", 120, 290)
      }

      // Save the PDF
      doc.save(`GEM_Assessment_${userName.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.pdf`)

      toast.success("PDF report generated successfully!")
    } catch (error) {
      console.error("Error generating PDF:", error)
      toast.error("Failed to generate PDF report. Please try again.")
    } finally {
      setIsGeneratingPDF(false)
    }
  }

  if (isLoading) {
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

      <main className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="mb-8">
          <Link
            href="/assessment/results"
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={18} className="mr-2" />
            <span>Back to Results</span>
          </Link>
        </div>

        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold mb-4">{userName}, here are your results</h1>
          <p className="text-gray-600">Your detailed virtue scores reveal your inner strengths and areas for growth</p>
        </div>

        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input placeholder="Search virtues..." className="pl-10" value={searchQuery} onChange={handleSearch} />
            </div>
            <Button
              variant="outline"
              className="flex items-center gap-2"
              onClick={() => generatePDF()}
              disabled={isGeneratingPDF}
            >
              <Download size={18} />
              <span>{isGeneratingPDF ? "Generating..." : "Download Report"}</span>
            </Button>
          </div>

          <Tabs defaultValue="all" onValueChange={handleTabChange}>
            <TabsList className="w-full overflow-x-auto flex-nowrap mb-6">
              <TabsTrigger value="all">All Virtues</TabsTrigger>
              {DOMAINS.map((domain) => (
                <TabsTrigger key={domain} value={domain}>
                  {domain}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={activeTab} className="mt-0">
              <div className="space-y-6">
                {filteredScores.length > 0 ? (
                  filteredScores.map((virtue, index) => (
                    <motion.div
                      key={`${virtue.name}-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                      className="flex items-center gap-4"
                    >
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
                      <div className="flex-grow">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{virtue.name}</span>
                          <span className="text-sm font-bold">{virtue.score.toFixed(1)}</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: getScoreColor(virtue.score) }}
                            initial={{ width: 0 }}
                            animate={{ width: `${(virtue.score / 10) * 100}%` }}
                            transition={{ duration: 1, delay: 0.2 + index * 0.03 }}
                          ></motion.div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500">No virtues found matching your search.</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-12 border-t pt-8">
          <h2 className="text-xl font-bold mb-4">What do these scores mean?</h2>
          <p className="text-gray-700 mb-4">
            Your virtue scores reflect how strongly each quality is expressed in your life right now. Higher scores
            (7-10) indicate virtues that come naturally to you, while mid-range scores (4-6) show qualities you access
            situationally. Lower scores (1-3) represent virtues that may be underdeveloped or blocked.
          </p>
          <p className="text-gray-700 mb-4">
            Remember that all virtues exist within you—low scores don't mean absence, just current imbalance. The GEM
            approach helps you recognize these patterns so you can consciously develop underexpressed virtues and
            maintain balance in those that are strong.
          </p>
          <div className="mt-8 text-center">
            <Button
              className="bg-blue-primary hover:bg-blue-primary/90"
              onClick={generatePDF}
              disabled={isGeneratingPDF}
            >
              {isGeneratingPDF ? (
                <span className="flex items-center">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                  Generating PDF...
                </span>
              ) : (
                "Download My Full Report"
              )}
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
