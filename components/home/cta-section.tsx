"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircleIcon } from "lucide-react"
import { motion } from "framer-motion"

export default function CTASection() {
  return (
    <section className="mx-auto px-4 py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-primary to-purple-light opacity-90"></div>

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/5 rounded-full blur-2xl"></div>
      </div>

      <motion.div
        className="max-w-3xl mx-auto relative z-10 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
          Ready to Uncover Your Inner Gems?
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Take the first step toward understanding your true potential and achieving balance in all areas of your life.
        </p>

        <Link href="/assessment">
          <Button className="bg-white hover:bg-gray-100 text-blue-primary font-medium px-8 py-6 rounded-full text-lg h-auto shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            Take the GEM Assessment
          </Button>
        </Link>

        <div className="mt-6 flex justify-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-white">
            <CheckCircleIcon className="h-5 w-5" />
            <span className="text-sm">Free Basic Assessment</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <CheckCircleIcon className="h-5 w-5" />
            <span className="text-sm">5 Minutes to Complete</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <CheckCircleIcon className="h-5 w-5" />
            <span className="text-sm">Secure & Confidential</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
