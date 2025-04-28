"use client"

import { useScrollToHash } from "@/hooks/use-scroll-to-hash"
import SiteLayout from "@/components/layout/site-layout"
import HeroSection from "@/components/home/hero-section"
import WhyThisMattersSection from "@/components/home/why-this-matters-section"
import HowItWorksSection from "@/components/home/how-it-works-section"
import ResearchCard from "@/components/home/research-card"
import WhyGemIsDifferentSection from "@/components/home/why-gem-is-different-section"
import WhatYouGetSection from "@/components/home/what-you-get-section"
import ClosingInvitationSection from "@/components/home/closing-invitation-section"
import { motion } from "framer-motion"
import AbstractShapes from "@/components/home/abstract-shapes"
// Import the new DecorativeBlob component
import DecorativeBlob from "@/components/home/decorative-blob"

export default function Home() {
  // We still need to initialize useScrollToHash even though we use it in the header
  useScrollToHash()

  return (
    <SiteLayout>
      <motion.div
        className="max-w-[1920px] mx-auto bg-[#8fdfda]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <AbstractShapes />
        <DecorativeBlob />
        <HeroSection />
        <WhyThisMattersSection />
        <HowItWorksSection />
        <ResearchCard />
        <WhyGemIsDifferentSection />
        <WhatYouGetSection />
        <ClosingInvitationSection />
      </motion.div>
    </SiteLayout>
  )
}
