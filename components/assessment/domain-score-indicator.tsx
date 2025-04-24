"use client"

import { motion } from "framer-motion"
import type { DomainScore } from "@/types/assessment"

interface DomainScoreIndicatorProps {
  domain: DomainScore
  size?: number
  strokeWidth?: number
  showLabel?: boolean
  showScore?: boolean
  delay?: number
}

export default function DomainScoreIndicator({
  domain,
  size = 80,
  strokeWidth = 8,
  showLabel = true,
  showScore = true,
  delay = 0,
}: DomainScoreIndicatorProps) {
  // Calculate dimensions
  const center = size / 2
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  // Calculate arc length based on score (0-10 scale)
  const normalizedScore = domain.score / 10
  const arcLength = circumference * normalizedScore

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg width={size} height={size} className="absolute top-0 left-0">
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth={strokeWidth}
            strokeOpacity={0.5}
          />
        </svg>

        {/* Score arc */}
        <svg width={size} height={size} className="absolute top-0 left-0">
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={domain.color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - arcLength }}
            transition={{ duration: 1, delay, ease: "easeOut" }}
          />
        </svg>

        {/* Score text */}
        {showScore && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: delay + 0.5 }}
          >
            <span className="font-bold text-lg" style={{ color: domain.color }}>
              {domain.score.toFixed(1)}
            </span>
          </motion.div>
        )}
      </div>

      {/* Domain label */}
      {showLabel && (
        <motion.div
          className="mt-2 text-xs text-center font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: delay + 0.3 }}
        >
          {domain.domain}
        </motion.div>
      )}
    </div>
  )
}
