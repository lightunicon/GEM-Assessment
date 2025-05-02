"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import AbstractBlob from "@/public/images/abstract-blob.png"


export default function WhyGemIsDifferentSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const [visibleCards, setVisibleCards] = useState(4)

  useEffect(() => {
    const handleResize = () => {
      setVisibleCards(window.innerWidth < 768 ? 2 : 4)
    }

    // Set initial value
    handleResize()

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const differences = [
    {
      title: "Action oriented",
      icon: (
        <svg width="64" height="65" viewBox="0 0 64 65" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M63.9996 32.409L19.5762 57.8134V7.00195L63.9996 32.409Z" fill="#191818" />
          <path d="M18.0669 32.409L0.347656 43.243V21.5723L18.0669 32.409Z" fill="#191818" />
        </svg>
      ),
      description: "You walk away with insights and strategies you can apply.",
      color: "bg-gray-100",
      textColor: "black",
    },
    {
      title: "Holistic",
      icon: (
        <svg width="64" height="65" viewBox="0 0 64 65" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M31.4838 59.6472C16.4008 59.6472 4.12891 47.3753 4.12891 32.2923C4.12891 17.2094 16.4008 4.9375 31.4838 4.9375C46.5667 4.9375 58.8386 17.2094 58.8386 32.2923C58.8386 47.3753 46.5667 59.6472 31.4838 59.6472ZM31.4838 10.6027C19.5248 10.6027 9.79411 20.3334 9.79411 32.2923C9.79411 44.2513 19.5248 53.982 31.4838 53.982C43.4427 53.982 53.1734 44.2513 53.1734 32.2923C53.1734 20.3334 43.4427 10.6027 31.4838 10.6027Z"
            fill="#191818"
          />
          <path
            d="M31.4836 47.769C40.0312 47.769 46.9604 40.8398 46.9604 32.2922C46.9604 23.7446 40.0312 16.8154 31.4836 16.8154C22.936 16.8154 16.0068 23.7446 16.0068 32.2922C16.0068 40.8398 22.936 47.769 31.4836 47.769Z"
            fill="#191818"
          />
        </svg>
      ),
      description: "Evaluates your relationships, mindset, and purpose in harmony.",
      color: "bg-gray-100",
      textColor: "black",
    },
    {
      title: "Non-dogmatic",
      icon: (
        <svg width="81" height="65" viewBox="0 0 81 65" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M54.3701 54.6363C68.0212 54.6363 79.0899 43.5701 79.0899 29.9165H66.73C66.73 36.742 61.1956 42.2764 54.3701 42.2764"
            fill="#191818"
          />
          <path
            d="M25.2422 29.9165C11.5912 29.9165 0.522461 40.9827 0.522461 54.6363H12.8823C12.8823 47.8107 18.4167 42.2764 25.2422 42.2764"
            fill="#191818"
          />
          <path
            d="M25.2423 27.2318C29.8851 27.2318 33.6488 23.4681 33.6488 18.8254C33.6488 14.1826 29.8851 10.4189 25.2423 10.4189C20.5996 10.4189 16.8359 14.1826 16.8359 18.8254C16.8359 23.4681 20.5996 27.2318 25.2423 27.2318Z"
            fill="#191818"
          />
          <path
            d="M71.8518 27.2318C76.4945 27.2318 80.2582 23.4681 80.2582 18.8254C80.2582 14.1826 76.4945 10.4189 71.8518 10.4189C67.209 10.4189 63.4453 14.1826 63.4453 18.8254C63.4453 23.4681 67.209 27.2318 71.8518 27.2318Z"
            fill="#191818"
          />
          <path
            d="M27.4443 29.9165C41.0954 29.9165 52.1641 40.9827 52.1641 54.6363C38.513 54.6363 27.4443 43.5701 27.4443 29.9165Z"
            fill="#191818"
          />
        </svg>
      ),
      description: "Rooted in universal values—not rigid ideologies or trends.",
      color: "bg-gray-100",
      textColor: "black",
    },
    {
      title: "Evolving",
      icon: (
        <svg width="77" height="65" viewBox="0 0 77 65" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12.7061 59.3536C19.2602 59.3536 24.5734 54.0405 24.5734 47.4864C24.5734 40.9323 19.2602 35.6191 12.7061 35.6191C6.15202 35.6191 0.838867 40.9323 0.838867 47.4864C0.838867 54.0405 6.15202 59.3536 12.7061 59.3536Z"
            fill="#191818"
          />
          <path
            d="M49.9377 59.3538C64.3942 59.3538 76.1136 47.6345 76.1136 33.1779C76.1136 18.7213 64.3942 7.00195 49.9377 7.00195C35.4811 7.00195 23.7617 18.7213 23.7617 33.1779C23.7617 47.6345 35.4811 59.3538 49.9377 59.3538Z"
            fill="#191818"
          />
        </svg>
      ),
      description: "Your inner balance shifts over time. GEM helps track and guide that growth.",
      color: "bg-gray-100",
      textColor: "black",
    },
    {
      title: "Strength based",
      icon: (
        <svg width="67" height="65" viewBox="0 0 67 65" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10.434 57.3198C15.6621 57.3198 19.9004 53.0816 19.9004 47.8535C19.9004 42.6254 15.6621 38.3872 10.434 38.3872C5.20596 38.3872 0.967773 42.6254 0.967773 47.8535C0.967773 53.0816 5.20596 57.3198 10.434 57.3198Z"
            fill="#191818"
          />
          <path
            d="M23.5884 7.00195C11.8533 18.737 11.8533 37.764 23.5884 49.4991C35.3235 61.2341 54.3505 61.2341 66.0855 49.4991L23.5884 7.00195Z"
            fill="#191818"
          />
        </svg>
      ),
      description:
        "GEM reveals imbalances not by labeling flaws, but by building on your inherent strengths and purity of intent.",
      color: "bg-gray-100",
      textColor: "black",
    },
    {
      title: "Built for Depth",
      icon: (
        <svg width="266" height="65" viewBox="0 0 266 65" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M32.5 7.80859C18.4181 7.80859 7 19.2241 7 33.3086C7 47.3931 18.4155 58.8086 32.5 58.8086C46.5845 58.8086 58 47.3931 58 33.3086C58 19.2241 46.5845 7.80859 32.5 7.80859ZM32.5 51.1725C28.1023 51.1725 24.5367 47.607 24.5367 43.2118C24.5367 38.8167 28.1023 35.2485 32.5 35.2485C36.8977 35.2485 40.4633 38.8141 40.4633 43.2118C40.4633 47.6095 36.8977 51.1725 32.5 51.1725Z"
            fill="#191818"
          />
        </svg>
      ),
      description:
        "Goes beyond surface labels to reveal the root causes—virtues that are overused, neglected, or out of sync.",
      color: "bg-gray-100",
      textColor: "black",
    },
  ]

  const maxIndex = differences.length - visibleCards

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  // Determine if buttons should be disabled
  const isLeftDisabled = currentIndex === 0
  const isRightDisabled = currentIndex === maxIndex

  return (
    <section className="py-16 md:py-24 bg-[#8fdfda] overflow-visible">
      <div className="absolute md:right-0 md:h-[700px] md:w-full md:w-1/2 overflow-hidden pointer-events-none">
          <Image
            src={AbstractBlob}
            alt="Abstract colorful shapes"
            width={501}
            height={301}
            className="absolute right-0 h-full object-contain object-right h-[650px]"
          />
      </div>
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-purple-light to-pink-primary bg-clip-text">
            Why Gem Is Different
          </h2>
          <p className="text-xl font-medium">This isn't another personality test.</p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          <div ref={containerRef} className="overflow-hidden">
            <motion.div
              className="flex gap-3 md:gap-6"
              animate={{ x: `-${currentIndex * (100 / (visibleCards === 2 ? 2 : 4))}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {differences.map((item, index) => (
                <motion.div
                  key={item.title}
                  className={`flex-shrink-0 w-[calc(50%-6px)] md:w-[calc(25%-18px)] bg-gradient-to-br ${item.color} px-8 py-4 md:p-4 rounded-lg shadow-lg border border-gray-200/50 transition-all duration-300`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                >
                  <div className={`${item.textColor} mb-4 transform scale-75 md:scale-100 origin-left`}>
                    {item.icon}
                  </div>
                  <h3 className={`text-lg md:text-2xl font-bold mb-2 md:mb-4 ${item.textColor}`}>{item.title}</h3>
                  <p className="text-black text-sm md:text-base">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="flex justify-center mt-10 gap-4">
            <button
              onClick={prevSlide}
              className={`p-2 rounded-full border border-gray-300 bg-gray-100 ${isLeftDisabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"}`}
              disabled={isLeftDisabled}
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className={`p-2 rounded-full border border-gray-300 bg-gray-100 ${isRightDisabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"}`}
              disabled={isRightDisabled}
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
