"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Image from "next/image"

export default function ClosingInvitationSection() {
  const { isLoading } = useAuth()
  const router = useRouter()

  const handleStartAssessment = () => {
    router.push("/assessment")
  }

  return (
    <section className="py-16 md:py-24 bg-[#8fdfda]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          {/* Heading and text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-black">A New Standard For Self-Understanding</h2>
            <p className="text-xl md:text-2xl mb-4 max-w-4xl mx-auto text-black">
              Lasting change starts with clarity. GEM gives you a real map of how your inner strengths shape your outer
              life.
            </p>
            <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto">
              Take the next step toward conscious, balanced growth.
            </p>

            <Button
              onClick={handleStartAssessment}
              className="bg-white hover:bg-gray-100 text-black font-medium px-8 py-4 rounded-full text-lg h-auto"
              disabled={isLoading}
            >
              Start Your Free Assessment
            </Button>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-3xl mx-auto"
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Cl6WfQHGzpEiURcuHbxbQs3SjPBirj.png"
              alt="Three diverse people holding a circular object"
              width={1000}
              height={700}
              className="w-full h-auto"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
