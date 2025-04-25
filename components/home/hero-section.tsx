"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function HeroSection() {
  const { isLoading } = useAuth()
  const router = useRouter()

  const handleStartAssessment = () => {
    router.push("/assessment")
  }

  // Replace the background gradient circles with more vibrant ones
  const backgroundGradients = `
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-primary/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-primary/10 rounded-full blur-3xl -z-10"></div>
`

  // Replace the heading with a gradient text version
  const gradientHeading = `
          <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight md:leading-[110%] bg-gradient-to-r from-blue-primary via-pink-primary to-purple-light bg-clip-text text-transparent">
            Discover Your Inner Architecture. Bring harmony to your life by balancing the virtues that define<br /> who you are.
          </h1>
`

  // Update the button to use gradient background
  const gradientButton = `
            <Button
              onClick={handleStartAssessment}
              className="bg-gradient-to-r from-blue-primary to-purple-light hover:opacity-90 text-white font-medium px-8 py-4 rounded-full text-lg shadow-lg shadow-blue-primary/20"
              disabled={isLoading}
            >
              Take the Assessment
            </Button>
`

  // Replace the section background
  const sectionBackground = `section className="mx-auto pt-12 md:pt-[100px] pb-12 md:pb-24 relative px-4 overflow-hidden bg-gradient-to-b from-white to-blue-50/30"`

  return (
    <section className="mx-auto pt-12 md:pt-[100px] pb-12 md:pb-24 relative px-4 overflow-hidden bg-gradient-to-b from-white to-blue-50/30">
      {/* Background gradient circles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-primary/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-primary/10 rounded-full blur-3xl -z-10"></div>

      <div className="mx-auto text-center max-w-[908px] w-full relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight md:leading-[110%] bg-gradient-to-r from-blue-primary via-pink-primary to-purple-light bg-clip-text text-transparent">
            Discover Your Inner Architecture. Bring harmony to your life by balancing the virtues that define
            <br /> who you are.
          </h1>
          <p className="font-medium text-lg md:text-xl mb-8 mx-auto pt-4 md:pt-[25px] text-gray-700">
            The GEM Assessment maps your internal landscape across six core life domains—revealing the hidden patterns
            behind your behavior, relationships, decisions, and sense of purpose.
          </p>
        </motion.div>

        <div className="relative pt-[15px]">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Button
              onClick={handleStartAssessment}
              className="bg-gradient-to-r from-blue-primary to-purple-light hover:opacity-90 text-white font-medium px-8 py-4 rounded-full text-lg shadow-lg shadow-blue-primary/20"
              disabled={isLoading}
            >
              Take the Assessment
            </Button>
          </motion.div>

          <div className="relative pt-[15px] mt-16">
            <motion.div
              className="flex justify-center"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/people-coloured-wall-wrfeOj1pYNCNOIRTB6nFeYYfcGtPg1.png"
                alt="People with colorful background"
                width={821}
                height={778}
                className="max-w-full h-auto rounded-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.7 }}
            >
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/blue-dots-pEJI44GCu8RYBLePOc7OfLqP4ISbqE.png"
                alt="Blue dots shape"
                width={315}
                height={153}
                className="absolute -bottom-14 z-10 rotate-[-9.08] right-0 md:right-[274px] max-w-[200px] md:max-w-full"
              />
            </motion.div>

            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.7 }}
            >
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pink-shape-dMx1cws58AXLqxiQpxkjrfbLCCXXR6.png"
                alt="Pink shape"
                width={346}
                height={138}
                className="absolute -bottom-20 right-5 z-10 rotate-[-167.67] max-w-[200px] md:max-w-full"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
