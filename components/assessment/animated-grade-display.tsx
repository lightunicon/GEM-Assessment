"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import confetti from "canvas-confetti"
import type { DomainScore } from "@/types/assessment"

interface AnimatedGradeDisplayProps {
  domainScores: DomainScore[]
  size?: number
}

export default function AnimatedGradeDisplay({ domainScores, size = 300 }: AnimatedGradeDisplayProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  // Calculate average score
  const averageScore = domainScores.reduce((sum, domain) => sum + domain.score, 0) / domainScores.length
  const roundedScore = Math.round(averageScore * 10) / 10

  // Launch confetti effect
  const launchConfetti = () => {
    const canvasElement = document.createElement("canvas")
    canvasElement.style.position = "fixed"
    canvasElement.style.inset = "0"
    canvasElement.style.width = "100%"
    canvasElement.style.height = "100%"
    canvasElement.style.pointerEvents = "none"
    canvasElement.style.zIndex = "100"
    document.body.appendChild(canvasElement)

    const myConfetti = confetti.create(canvasElement, {
      resize: true,
      useWorker: true,
    })

    // Calculate center position based on window size
    const centerX = 0.5
    const centerY = 0.5

    // Fire confetti from bottom center
    myConfetti({
      particleCount: 100,
      spread: 70,
      origin: { x: centerX, y: 0.7 },
      colors: ["#ff03bc", "#0062ff", "#00cebf", "#6b23d4", "#eac305"],
      ticks: 300,
    })

    // Remove canvas after animation completes
    setTimeout(() => {
      document.body.removeChild(canvasElement)
    }, 5000)
  }

  useEffect(() => {
    // Delay the appearance of the score for a dramatic effect
    const timer1 = setTimeout(() => {
      setIsVisible(true)
    }, 1000)

    // Delay the confetti effect to start after the score appears
    const timer2 = setTimeout(() => {
      setShowConfetti(true)
      launchConfetti()
    }, 1500)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
      style={{ width: size, height: size }}
    >
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="flex flex-col items-center justify-center"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 15,
              duration: 0.8,
            }}
          >
            <motion.div
              className="rounded-full flex items-center justify-center bg-gradient-to-r from-blue-primary to-pink-primary"
              style={{
                width: size * 0.4,
                height: size * 0.4,
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
              }}
              initial={{ rotateY: 180 }}
              animate={{ rotateY: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="text-4xl md:text-5xl font-bold text-white">{roundedScore.toFixed(1)}</span>
            </motion.div>

            <motion.div
              className="mt-2 text-lg font-medium text-gray-700"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              Average Score
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cannon effect */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2"
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: -size * 0.5, opacity: [0, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <div className="relative">
              {/* Cannon base */}
              <div
                className="w-12 h-8 bg-gray-700 rounded-md mx-auto"
                style={{ borderTopLeftRadius: "20px", borderTopRightRadius: "20px" }}
              />

              {/* Confetti particles */}
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: ["#ff03bc", "#0062ff", "#00cebf", "#6b23d4", "#eac305"][i % 5],
                    left: `${Math.random() * 40 - 20}px`,
                    bottom: "8px",
                  }}
                  initial={{ y: 0, opacity: 0 }}
                  animate={{
                    y: -Math.random() * 60 - 20,
                    x: (Math.random() - 0.5) * 60,
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1 + Math.random() * 0.5,
                    delay: Math.random() * 0.3,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
