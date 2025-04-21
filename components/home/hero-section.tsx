"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"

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
    <section className="mx-auto pt-12 md:pt-[100px] pb-12 md:pb-24 relative px-4">
      <div className="mx-auto text-center max-w-[908px] w-full">
        <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight md:leading-[100%]">
          You Are Born Noble. Discover Your Treasures Within
        </h1>
        <p className="font-semibold text-lg md:text-2xl mb-8 mx-auto pt-4 md:pt-[25.57px]">
          Negative behaviours are signs of imbalanced spiritual qualities. Take the GEM Assessment to reveal your
          virtues.
        </p>
        <div className="relative pt-[15.57px]">
          <div
            className="absolute top-0 bg-white text-black font-medium px-6 py-2 z-10 left-1/2 transform -translate-x-1/2 mt-4"
            style={{
              width: "280px",
              height: "84px",
              opacity: "0.2",
              borderRadius: "444px",
            }}
          ></div>
          <Button
            onClick={handleStartAssessment}
            className="absolute top-0 bg-white hover:bg-gray-100 text-black font-medium px-4 md:px-6 py-2 rounded-full z-10 left-1/2 transform -translate-x-1/2 mt-4"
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
          <div className="relative pt-[15px] mt-16">
            <div className="flex justify-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/people-coloured-wall-wrfeOj1pYNCNOIRTB6nFeYYfcGtPg1.png"
                alt="People with colorful background"
                width={821}
                height={778}
                className="max-w-full h-auto"
              />
            </div>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/blue-dots-pEJI44GCu8RYBLePOc7OfLqP4ISbqE.png"
              alt="Blue dots shape"
              width={315}
              height={153}
              className="absolute -bottom-14 z-10 rotate-[-9.08] right-0 md:right-[274px] max-w-[200px] md:max-w-full"
            />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pink-shape-dMx1cws58AXLqxiQpxkjrfbLCCXXR6.png"
              alt="Pink shape"
              width={346}
              height={138}
              className="absolute -bottom-20 right-5 z-10 rotate-[-167.67] max-w-[200px] md:max-w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
