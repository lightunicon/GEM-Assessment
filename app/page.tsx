"use client"

import { useScrollToHash } from "@/hooks/use-scroll-to-hash"
import SiteLayout from "@/components/layout/site-layout"
import HeroSection from "@/components/home/hero-section"
import ProblemSection from "@/components/home/problem-section"
import CoreConceptSection from "@/components/home/core-concept-section"
import ScienceSection from "@/components/home/science-section"
import HowItWorksSection from "@/components/home/how-it-works-section"
import BenefitsSection from "@/components/home/benefits-section"
import TestimonialsSection from "@/components/home/testimonials-section"
import CTASection from "@/components/home/cta-section"
import { motion } from "framer-motion"

export default function Home() {
  // We still need to initialize useScrollToHash even though we use it in the header
  useScrollToHash()

  return (
    <SiteLayout>
      <motion.div
        className="max-w-[1920px] mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <HeroSection />
        <ProblemSection />
        <CoreConceptSection />
        <ScienceSection />
        <HowItWorksSection />
        <BenefitsSection />
        <TestimonialsSection />
        <CTASection />
      </motion.div>
    </SiteLayout>
  )
}
