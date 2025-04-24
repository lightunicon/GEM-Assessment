"use client"

import { motion } from "framer-motion"
import { useMemo } from "react"
import type { DomainScore } from "@/types/assessment"
import AnimatedGradeDisplay from "./animated-grade-display"

interface DomainCircleVisualizationProps {
  domainScores: DomainScore[]
  size?: number
  strokeWidth?: number
  showLabels?: boolean
  showGrade?: boolean
}

export default function DomainCircleVisualization({
  domainScores,
  size = 300,
  strokeWidth = 12,
  showLabels = true,
  showGrade = true,
}: DomainCircleVisualizationProps) {
  // Sort domains in specific order
  const sortedDomains = useMemo(() => {
    const domainOrder = [
      "Spiritual Practice",
      "Purpose & Meaning",
      "Service & Contribution",
      "Relationships & Community",
      "Health & Wellbeing",
      "Growth & Learning",
    ]

    return [...domainScores].sort((a, b) => domainOrder.indexOf(a.domain) - domainOrder.indexOf(b.domain))
  }, [domainScores])

  // Calculate dimensions
  const center = size / 2
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  // Calculate the starting angle for each domain arc (in degrees)
  // We'll start from the top (270 degrees) and go clockwise
  const startAngles = [270, 330, 30, 90, 150, 210]

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Background circles */}
      <svg width={size} height={size} className="absolute top-0 left-0">
        {[1].map((scale, i) => (
          <circle
            key={i}
            cx={center}
            cy={center}
            r={radius * scale}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth={strokeWidth}
            strokeOpacity={0.5}
          />
        ))}
      </svg>

      {/* Domain arcs */}
      <svg width={size} height={size} className="absolute top-0 left-0">
        {sortedDomains.map((domain, i) => {
          // Calculate arc length based on score (0-10 scale)
          const normalizedScore = domain.score / 10
          const arcLength = (60 / 360) * circumference * normalizedScore

          // Calculate stroke-dasharray and stroke-dashoffset
          const dashArray = `${arcLength} ${circumference}`

          // Calculate rotation to position the arc
          const rotation = startAngles[i]

          return (
            <motion.circle
              key={domain.domain}
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke={domain.color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={dashArray}
              strokeDashoffset={0}
              transform={`rotate(${rotation} ${center} ${center})`}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference - arcLength }}
              transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
            />
          )
        })}
      </svg>

      {/* Domain labels */}
      {showLabels && (
        <div className="absolute inset-0">
          {sortedDomains.map((domain, i) => {
            // Calculate label position
            const angle = ((startAngles[i] + 30) * Math.PI) / 180
            const labelRadius = radius + 25
            const x = center + labelRadius * Math.cos(angle)
            const y = center + labelRadius * Math.sin(angle)

            // Determine text alignment based on position
            const textAlign = x < center - 10 ? "right" : x > center + 10 ? "left" : "center"

            return (
              <motion.div
                key={domain.domain}
                className="absolute text-xs font-medium whitespace-nowrap"
                style={{
                  top: y,
                  left: x,
                  transform: `translate(${textAlign === "right" ? "-100%" : textAlign === "center" ? "-50%" : "0"}, -50%)`,
                  color: domain.color,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
              >
                <div className="flex items-center gap-1">
                  <span>{domain.domain}</span>
                  <span className="font-bold">{domain.score.toFixed(1)}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Animated Grade Display */}
      {showGrade && <AnimatedGradeDisplay domainScores={domainScores} size={size} />}
    </div>
  )
}
