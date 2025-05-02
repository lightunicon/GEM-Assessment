"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, Search } from "lucide-react"
import { motion } from "framer-motion"
import type { VirtueScore, AssessmentResult, Domain } from "@/types/assessment"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { jsPDF } from "jspdf"
import autoTable from "jspdf-autotable"
import { toast } from "sonner"

// Define all domains
const DOMAINS: Domain[] = [
  "Spiritual Practice",
  "Purpose & Meaning", 
  "Service & Contribution",
  "Relationships & Community",
  "Health & Wellbeing",
  "Growth & Learning",
]

export default function InsightsPage() {
  const [virtueScores, setVirtueScores] = useState<VirtueScore[]>([])
  const [filteredScores, setFilteredScores] = useState<VirtueScore[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("Spiritual Practice")
  const [userName, setUserName] = useState("Guest")
  const [domainScores, setDomainScores] = useState<any[]>([])
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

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
        { name: "Patience", score: 6.0, domain: "Relationships & Community" },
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
    const domainMapping: Record<string, Domain> = {
      Assertiveness: "Growth & Learning",
      Authenticity: "Purpose & Meaning",
      Beauty: "Spiritual Practice",
      Caring: "Relationships & Community",
      Charity: "Service & Contribution",
      Cleanliness: "Health & Wellbeing",
      Commitment: "Purpose & Meaning",
      Compassion: "Relationships & Community",
      Confidence: "Growth & Learning",
      Consideration: "Relationships & Community",
      Contentment: "Spiritual Practice",
      Cooperation: "Relationships & Community",
      Courage: "Growth & Learning",
      Courtesy: "Relationships & Community",
      Creativity: "Growth & Learning",
      Detachment: "Spiritual Practice",
      Diligence: "Growth & Learning",
      Enthusiasm: "Health & Wellbeing",
      Excellence: "Growth & Learning",
      Faithfulness: "Spiritual Practice",
      Flexibility: "Growth & Learning",
      Forbearance: "Spiritual Practice",
      Forgiveness: "Relationships & Community",
      Friendliness: "Relationships & Community",
      Generosity: "Service & Contribution",
      Gentleness: "Relationships & Community",
      Grace: "Spiritual Practice",
      Gratitude: "Spiritual Practice",
      Helpfulness: "Service & Contribution",
      Honesty: "Purpose & Meaning",
      Honor: "Purpose & Meaning",
      Hope: "Spiritual Practice",
      Humility: "Spiritual Practice",
      Idealism: "Purpose & Meaning",
      Integrity: "Purpose & Meaning",
      Joyfulness: "Health & Wellbeing",
      Justice: "Service & Contribution",
      Kindness: "Relationships & Community",
      Love: "Relationships & Community",
      Loyalty: "Relationships & Community",
      Mercy: "Service & Contribution",
      Modesty: "Spiritual Practice",
      Moderation: "Health & Wellbeing",
      Obedience: "Purpose & Meaning",
      Orderliness: "Health & Wellbeing",
      Patience: "Relationships & Community",
      Peacefulness: "Spiritual Practice",
      Perseverance: "Growth & Learning",
      Purity: "Spiritual Practice",
      Purposefulness: "Purpose & Meaning",
      Reliability: "Relationships & Community",
      Respect: "Relationships & Community",
      Responsibility: "Purpose & Meaning",
      Reverence: "Spiritual Practice",
      "Self-discipline": "Health & Wellbeing",
      Service: "Service & Contribution",
      Tact: "Relationships & Community",
      Thankfulness: "Spiritual Practice",
    }

    // Generate scores for each virtue (between 1.0 and 10.0)
    return virtues
      .map((virtue) => {
        // Generate a random score with one decimal place
        const score = Math.round((Math.random() * 9 + 1) * 10) / 10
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

      autoTable(doc, {
        startY: 60,
        head: [["Domain", "Score"]],
        body: domainData,
        theme: "striped",
        headStyles: { fillColor: [0, 98, 255] },
      })

      // Add virtue scores section
      doc.setFontSize(16)
      doc.text("Virtue Scores", 20, (doc as any).lastAutoTable.finalY + 15)

      // Group virtues by domain
      const virtuesByDomain: Record<string, VirtueScore[]> = {}
      DOMAINS.forEach((domain) => {
        virtuesByDomain[domain] = virtueScores.filter((virtue) => virtue.domain === domain)
      })

      let yPosition = (doc as any).lastAutoTable.finalY + 20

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

          autoTable(doc, {
            startY: yPosition + 5,
            head: [["Virtue", "Score"]],
            body: virtueData,
            theme: "grid",
            headStyles: { fillColor: [255, 3, 188] },
          })

          yPosition = (doc as any).lastAutoTable.finalY + 15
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

  // Helper to scroll the active tab into view and center it
  const scrollToActiveTab = (index: number) => {
    if (tabRefs.current[index] && tabListRef.current) {
      const tab = tabRefs.current[index]
      const container = tabListRef.current
      if (tab && container) {
        const tabRect = tab.getBoundingClientRect()
        const containerRect = container.getBoundingClientRect()
        const offset = tab.offsetLeft - container.offsetLeft - (containerRect.width / 2) + (tabRect.width / 2)
        container.scrollTo({ left: offset, behavior: "smooth" })
      }
    }
  }

  // Scroll to active tab when activeTab changes
  useEffect(() => {
    const idx = DOMAINS.findIndex((d) => d === activeTab)
    if (idx !== -1) {
      scrollToActiveTab(idx)
    }
  }, [activeTab])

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

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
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
          <h1 className="text-3xl font-bold mb-4">{userName.split(' ')[0]}, here are your results</h1>
          <p className="text-gray-600">Your detailed virtue scores reveal your inner strengths and areas for growth</p>
        </div>

        <div
          ref={tabListRef}
          className="flex overflow-x-auto no-scrollbar flex-nowrap justify-start md:justify-center border-b border-[#7EB3B1] px-4 mb-8 mb-3"
          style={{ scrollBehavior: "smooth" }}
        >
          {DOMAINS.map((domain, idx) => (
            <button
              key={domain}
              ref={el => { tabRefs.current[idx] = el; }}
              className={`text-center px-3 md:px-4 cursor-pointer flex-shrink-0 min-w-[80px] focus:outline-none ${
                activeTab === domain ? 'text-black font-bold mt-3' : 'text-black'}`}
              onClick={() => setActiveTab(domain)}
            >
              <div className="flex justify-center items-center">
                {domain === "Spiritual Practice" && (
                  <svg width="35" height="35" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M32.2008 22.2583C32.2008 27.4404 27.999 31.6423 22.8168 31.6423C17.6347 31.6423 13.4328 27.4404 13.4328 22.2583H4.04883C4.04883 32.6226 12.4506 41.0263 22.8168 41.0263C33.183 41.0263 41.5848 32.6245 41.5848 22.2583H32.2008Z"
                    fill="black"
                  />
                  <path
                    d="M29.1984 13.0201C29.1984 16.545 26.3409 19.4025 22.816 19.4025C19.2911 19.4025 16.4336 16.545 16.4336 13.0201C16.4336 9.49514 22.816 3.79346 22.816 3.79346C22.816 3.79346 29.1984 9.49514 29.1984 13.0201Z"
                    fill="black"
                  />
                </svg>
                )}
                {domain === "Purpose & Meaning" && (
                  <svg width="35" height="35" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22.8553 3.57031C12.4697 3.57031 4.04883 11.9893 4.04883 22.3768C4.04883 32.7642 12.4678 41.1832 22.8553 41.1832C33.2427 41.1832 41.6617 32.7642 41.6617 22.3768C41.6617 11.9893 33.2427 3.57031 22.8553 3.57031ZM22.8553 31.78C17.6625 31.78 13.4521 27.5695 13.4521 22.3768C13.4521 17.184 17.6625 12.9735 22.8553 12.9735C28.048 12.9735 32.2585 17.184 32.2585 22.3768C32.2585 27.5695 28.048 31.78 22.8553 31.78Z"
                    fill="black"
                  />
                </svg>
                )}
                {domain === "Service & Contribution" && (
                  <svg width="35" height="35" viewBox="0 0 44 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22.1992 44.3178C32.5635 44.3178 40.9672 35.916 40.9672 25.5498H31.5832C31.5832 30.732 27.3814 34.9338 22.1992 34.9338V44.3178Z"
                    fill="black"
                  />
                  <path
                    d="M22.1996 25.6506C17.0175 25.6506 12.8156 21.4487 12.8156 16.2666H3.43164C3.43164 26.6309 11.8334 35.0346 22.1996 35.0346V25.6506Z"
                    fill="black"
                  />
                  <path
                    d="M7.59529 13.2648C11.1202 13.2648 13.9777 10.4073 13.9777 6.8824C13.9777 3.3575 11.1202 0.5 7.59529 0.5C4.07038 0.5 1.21289 3.3575 1.21289 6.8824C1.21289 10.4073 4.07038 13.2648 7.59529 13.2648Z"
                    fill="black"
                  />
                  <path
                    d="M35.8365 22.5485C39.3614 22.5485 42.2189 19.691 42.2189 16.1661C42.2189 12.6412 39.3614 9.78369 35.8365 9.78369C32.3116 9.78369 29.4541 12.6412 29.4541 16.1661C29.4541 19.691 32.3116 22.5485 35.8365 22.5485Z"
                    fill="black"
                  />
                </svg>
                )}
                {domain === "Relationships & Community" && (
                  <svg width="35" height="35" viewBox="0 0 44 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M10.9231 17.8413C14.5977 17.8413 17.5766 14.8624 17.5766 11.1877C17.5766 7.51307 14.5977 4.53418 10.9231 4.53418C7.24842 4.53418 4.26953 7.51307 4.26953 11.1877C4.26953 14.8624 7.24842 17.8413 10.9231 17.8413Z"
                    fill="black"
                  />
                  <path
                    d="M33.6828 17.8413C37.3575 17.8413 40.3364 14.8624 40.3364 11.1877C40.3364 7.51307 37.3575 4.53418 33.6828 4.53418C30.0082 4.53418 27.0293 7.51307 27.0293 11.1877C27.0293 14.8624 30.0082 17.8413 33.6828 17.8413Z"
                    fill="black"
                  />
                  <path
                    d="M10.9231 40.02C14.5977 40.02 17.5766 37.0411 17.5766 33.3664C17.5766 29.6918 14.5977 26.7129 10.9231 26.7129C7.24842 26.7129 4.26953 29.6918 4.26953 33.3664C4.26953 37.0411 7.24842 40.02 10.9231 40.02Z"
                    fill="black"
                  />
                  <path
                    d="M33.6828 40.02C37.3575 40.02 40.3364 37.0411 40.3364 33.3664C40.3364 29.6918 37.3575 26.7129 33.6828 26.7129C30.0082 26.7129 27.0293 29.6918 27.0293 33.3664C27.0293 37.0411 30.0082 40.02 33.6828 40.02Z"
                    fill="black"
                  />
                </svg>
                )}
                {domain === "Health & Wellbeing" && (
                  <svg width="35" height="35" viewBox="0 0 44 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M41.1424 23.3813C41.1424 33.7456 32.7406 42.1493 22.3744 42.1493C12.0082 42.1493 3.60645 33.7475 3.60645 23.3813H41.1424Z"
                    fill="black"
                  />
                  <path
                    d="M3.60645 2.93213C13.9707 2.93213 22.3744 11.3339 22.3744 21.7001C12.0101 21.7001 3.60645 13.2983 3.60645 2.93213Z"
                    fill="black"
                  />
                </svg>
                )}
                {domain === "Growth & Learning" && (
                  <svg width="35" height="35" viewBox="0 0 44 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.24805 22.4346C13.6123 22.4346 22.016 30.8364 22.016 41.2025C11.6517 41.2025 3.24805 32.8008 3.24805 22.4346Z"
                    fill="black"
                  />
                  <path
                    d="M41.1615 22.4346C30.7972 22.4346 22.3936 30.8364 22.3936 41.2025C32.7578 41.2025 41.1615 32.8008 41.1615 22.4346Z"
                    fill="black"
                  />
                  <path
                    d="M22.0706 3.59717C29.3992 10.9257 29.3992 22.8088 22.0706 30.1393C14.7421 22.8107 14.7421 10.9276 22.0706 3.59717Z"
                    fill="black"
                  />
                </svg>
                )}
              </div>
              <div className="text-sm whitespace-nowrap">{domain}</div>
              {activeTab === domain && (
                <motion.div className="h-[0.1rem] bg-blue-primary mt-2" layoutId="activeTab" />
              )}
            </button>
          ))}
        </div>

        {/* Virtue List */}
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
                {/* Virtue name left-aligned, no circle */}
                <div className="w-40 text-left text-sm font-medium flex-shrink-0">{virtue.name}</div>
                <div className="flex-grow flex items-center">
                  <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: getScoreColor(virtue.score) }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(virtue.score / 5) * 100}%` }}
                      transition={{ duration: 1, delay: 0.2 + index * 0.03 }}
                    ></motion.div>
                  </div>
                  <span className="ml-4 text-sm font-bold w-8 text-right">{virtue.score.toFixed(1)}</span>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No virtues found matching your search.</p>
            </div>
          )}
        </div>

        <div className="mt-12 border-t pt-8">
          <h2 className="text-xl font-bold mb-4">What do these scores mean?</h2>
          <p className="text-gray-700 mb-4">
            Your virtue scores reflect how strongly each quality is expressed in your life right now. Higher scores
            (3.5-5) indicate virtues that come naturally to you, while mid-range scores (2-3.5) show qualities you
            access situationally. Lower scores (1-2) represent virtues that may be underdeveloped or blocked.
          </p>
          <p className="text-gray-700 mb-4">
            Remember that all virtues exist within you—low scores don't mean absence, just current imbalance. The GEM
            approach helps you recognize these patterns so you can consciously develop underexpressed virtues and
            maintain balance in those that are strong.
          </p>
          <div className="mt-8 text-center">
            <Button
              className="bg-black hover:bg-black/90 rounded-full"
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
