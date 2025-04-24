"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { useState } from "react"
import PremiumUpgradeModal from "./premium-upgrade-modal"

export default function PremiumInsightsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const router = useRouter()

  const handleUpgrade = () => {
    // In a real app, this would handle payment processing
    // For now, we'll just redirect to the insights page
    router.push("/assessment/insights")
  }

  return (
    <div className="border-t pt-8 mb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h2 className="text-2xl font-bold mb-2">See deeper insight</h2>
          <p className="text-gray-700 max-w-2xl">
            Your Growth Equilibrium Map reveals how your current habits and mindset are shaping your personal ecosystem. High scores in Relationships, Health, and Learning show strong external integration and self-regulation. Lower scores in Spiritual Practice, Purpose, and Service suggest gaps in internal coherence and broader impact.
          </p>
        </div>

        <div className="mt-6 md:mt-0 text-center">
          <div className="flex items-baseline">
            <span className="text-3xl font-bold">$19.00</span>
            <span className="text-gray-500 line-through ml-2">$39.00</span>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              className="mt-2 bg-black text-white hover:bg-black/80 rounded-[50px]"
              onClick={() => setIsModalOpen(true)}
            >
              See My GEM Insight
            </Button>
          </motion.div>
        </div>
      </div>

      <PremiumUpgradeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onUpgrade={handleUpgrade} />
    </div>
  )
}
