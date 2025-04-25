"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function ClosingInvitationSection() {
  const { isLoading } = useAuth()
  const router = useRouter()

  const handleStartAssessment = () => {
    router.push("/assessment")
  }

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-pink-primary to-purple-light bg-clip-text text-transparent"
          >
            Closing Invitation
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl font-medium mb-6"
          >
            You are not broken. You are experiencing imbalances.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl font-medium mb-12"
          >
            The GEM Assessment gives you the clarity to grow, align, and act—from the inside out.
          </motion.p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={handleStartAssessment}
              className="bg-gradient-to-r from-blue-primary to-purple-light hover:opacity-90 text-white font-medium px-8 py-4 rounded-full text-lg shadow-lg shadow-blue-primary/20"
              disabled={isLoading}
            >
              Take the Assessment
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
