"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function HeroSection() {
  const { user, isLoading, redirectToLogin } = useAuth()
  const router = useRouter()

  const handleStartAssessment = () => {
    if (user) {
      // User is logged in, redirect directly to assessment
      router.push("/assessment")
    } else {
      // User is not logged in, redirect to login page
      redirectToLogin()
    }
  }

  return (
    <section className="mx-auto pt-12 md:pt-[100px] pb-12 md:pb-24 relative px-4 overflow-hidden">
      {/* Background gradient circles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-primary/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-primary/10 rounded-full blur-3xl -z-10"></div>

      <div className="mx-auto text-center max-w-[908px] w-full relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight md:leading-[110%] bg-gradient-to-r from-blue-primary via-pink-primary to-purple-light bg-clip-text text-transparent">
            You Are Born Noble. Discover Your Treasures Within
          </h1>
          <p className="font-semibold text-lg md:text-2xl mb-8 mx-auto pt-4 md:pt-[25.57px] text-blue-dark">
            Negative behaviours are signs of imbalanced spiritual qualities. Take the GEM Assessment to reveal your
            virtues.
          </p>
        </motion.div>

        <div className="relative pt-[15.57px]">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div
              className="absolute top-0 bg-gradient-to-r from-pink-primary to-purple-light text-black font-medium px-6 py-2 z-10 left-1/2 transform -translate-x-1/2 mt-4"
              style={{
                width: "280px",
                height: "84px",
                opacity: "0.15",
                borderRadius: "444px",
                filter: "blur(8px)",
              }}
            ></div>
            <Button
              onClick={handleStartAssessment}
              className="absolute top-0 bg-gradient-to-r from-blue-primary to-purple-light hover:opacity-90 text-white font-medium px-4 md:px-6 py-2 rounded-full z-10 left-1/2 transform -translate-x-1/2 mt-4 shadow-lg shadow-blue-primary/20"
              style={{
                width: "280px",
                height: "54px",
                borderRadius: "222px",
                top: "15px",
              }}
              disabled={isLoading}
            >
              <p className="font-semibold text-base md:text-lg text-center">
                {isLoading ? "Loading..." : "Start Your Free Assessment"}
              </p>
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
