"use client"

import { useState } from "react"
import type { DomainScore } from "@/types/assessment"
import { DOMAIN_DESCRIPTIONS } from "@/data/questions"
import { motion } from "framer-motion"

interface LifeDomainsCircleProps {
  domainScores: DomainScore[]
  onDomainClick?: (domain: string) => void
  size?: "sm" | "md" | "lg"
}

export default function LifeDomainsCircle({ domainScores, onDomainClick, size = "lg" }: LifeDomainsCircleProps) {
  const [hoveredDomain, setHoveredDomain] = useState<string | null>(null)

  // Ensure domainScores is valid
  if (!domainScores || !Array.isArray(domainScores) || domainScores.length === 0) {
    return (
      <div className="flex items-center justify-center p-8">
        <p>No domain data available</p>
      </div>
    )
  }

  // Calculate positions for each domain circle
  const centerX = 150
  const centerY = 150
  const radius = 100
  const positions = [
    { x: centerX, y: centerY - radius }, // top
    { x: centerX + radius * 0.866, y: centerY - radius * 0.5 }, // top right
    { x: centerX + radius * 0.866, y: centerY + radius * 0.5 }, // bottom right
    { x: centerX, y: centerY + radius }, // bottom
    { x: centerX - radius * 0.866, y: centerY + radius * 0.5 }, // bottom left
    { x: centerX - radius * 0.866, y: centerY - radius * 0.5 }, // top left
  ]

  // Size classes
  const sizeClasses = {
    sm: "w-[300px] h-[300px]",
    md: "w-[400px] h-[400px]",
    lg: "w-[500px] h-[500px]",
  }

  const circleSizes = {
    sm: 40,
    md: 60,
    lg: 80,
  }

  const fontSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  }

  const descriptionPositions = [
    { x: centerX, y: centerY - radius - 60 }, // top
    { x: centerX + radius + 60, y: centerY - radius * 0.5 }, // top right
    { x: centerX + radius + 60, y: centerY + radius * 0.5 }, // bottom right
    { x: centerX, y: centerY + radius + 60 }, // bottom
    { x: centerX - radius - 60, y: centerY + radius * 0.5 }, // bottom left
    { x: centerX - radius - 60, y: centerY - radius * 0.5 }, // top left
  ]

  // Draw connecting lines between center and domain circles
  const renderConnectingLines = () => {
    return domainScores.slice(0, 6).map((_, index) => {
      const position = positions[index] || { x: centerX, y: centerY }

      return (
        <motion.line
          key={`line-${index}`}
          x1={centerX}
          y1={centerY}
          x2={position.x}
          y2={position.y}
          stroke="#e5e7eb"
          strokeWidth="2"
          strokeDasharray="4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
        />
      )
    })
  }

  return (
    <div className={`relative ${sizeClasses[size]} mx-auto`}>
      {/* SVG for connecting lines */}
      <svg className="absolute top-0 left-0 w-full h-full" style={{ zIndex: 1 }}>
        {renderConnectingLines()}
      </svg>

      {/* Decorative background elements */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full opacity-30"
        style={{ zIndex: 0 }}
      ></div>
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-white to-transparent opacity-70"
        style={{ zIndex: 0 }}
      ></div>

      {/* Center circle */}
      <motion.div
        className="absolute bg-white rounded-full shadow-lg flex items-center justify-center text-center"
        style={{
          width: circleSizes[size] * 1.2,
          height: circleSizes[size] * 1.2,
          left: centerX - (circleSizes[size] * 1.2) / 2,
          top: centerY - (circleSizes[size] * 1.2) / 2,
          zIndex: 10,
          background: "linear-gradient(135deg, #ffffff, #f9fafb)",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)",
        }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5, type: "spring" }}
      >
        <div className="flex flex-col items-center justify-center">
          <span className="font-bold text-xl text-blue-primary">GEM</span>
          <span className="text-xs text-gray-500">Your Balance</span>
        </div>
      </motion.div>

      {/* Domain circles */}
      {domainScores.slice(0, 6).map((domainScore, index) => {
        const isHovered = hoveredDomain === domainScore.domain
        const position = positions[index] || { x: centerX, y: centerY } // Fallback position
        const descPosition = descriptionPositions[index] || { x: centerX, y: centerY } // Description position

        return (
          <div key={domainScore.domain}>
            <motion.div
              className="absolute rounded-full flex flex-col items-center justify-center cursor-pointer shadow-lg"
              style={{
                width: circleSizes[size],
                height: circleSizes[size],
                left: position.x - circleSizes[size] / 2,
                top: position.y - circleSizes[size] / 2,
                background: `linear-gradient(135deg, ${domainScore.color}, ${adjustColor(domainScore.color, -20)})`,
                zIndex: isHovered ? 20 : 5,
                boxShadow: isHovered
                  ? `0 20px 25px -5px ${adjustColor(domainScore.color, 30, 0.3)}, 0 8px 10px -6px ${adjustColor(domainScore.color, 30, 0.2)}`
                  : `0 10px 15px -3px ${adjustColor(domainScore.color, 30, 0.2)}, 0 4px 6px -4px ${adjustColor(domainScore.color, 30, 0.1)}`,
              }}
              onMouseEnter={() => setHoveredDomain(domainScore.domain)}
              onMouseLeave={() => setHoveredDomain(null)}
              onClick={() => onDomainClick && onDomainClick(domainScore.domain)}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                stiffness: 200,
                damping: 15,
              }}
              whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="font-bold text-white text-xl drop-shadow-sm">{domainScore.score}</span>
              <span className="text-white text-xs font-medium drop-shadow-sm">{domainScore.domain.split(" ")[0]}</span>
            </motion.div>

            {/* Domain descriptions */}
            <motion.div
              className="absolute w-32 text-center"
              style={{
                left: descPosition.x - 64,
                top: descPosition.y - 10,
                fontSize: "10px",
                zIndex: 2,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
            >
              <p className="text-xs font-semibold" style={{ color: domainScore.color }}>
                {domainScore.domain}
              </p>
              <p className="text-[9px] text-gray-600 mt-1">
                {DOMAIN_DESCRIPTIONS[domainScore.domain].substring(0, 60)}
                {DOMAIN_DESCRIPTIONS[domainScore.domain].length > 60 ? "..." : ""}
              </p>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}

// Helper function to adjust color brightness
function adjustColor(color: string, amount: number, opacity?: number): string {
  // Convert hex to RGB
  let r = Number.parseInt(color.substring(1, 3), 16)
  let g = Number.parseInt(color.substring(3, 5), 16)
  let b = Number.parseInt(color.substring(5, 7), 16)

  // Adjust brightness
  r = Math.max(0, Math.min(255, r + amount))
  g = Math.max(0, Math.min(255, g + amount))
  b = Math.max(0, Math.min(255, b + amount))

  // Convert back to hex
  const hex = "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)

  if (opacity !== undefined) {
    // Convert to rgba
    return `rgba(${r}, ${g}, ${b}, ${opacity})`
  }

  return hex
}
