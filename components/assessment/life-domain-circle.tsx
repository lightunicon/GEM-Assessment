"use client"

import { useState } from "react"
import type { DomainScore } from "@/types/assessment"
import { getDomainInsight } from "@/utils/assessment-utils"

interface LifeDomainCircleProps {
  domainScore: DomainScore
  position: {
    top?: string
    bottom?: string
    left?: string
    right?: string
  }
  size: string
  onClick?: () => void
}

export default function LifeDomainCircle({ domainScore, position, size, onClick }: LifeDomainCircleProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { domain, score, color } = domainScore

  return (
    <div
      className={`absolute rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${
        isHovered ? "scale-110 z-20" : "z-10"
      }`}
      style={{
        backgroundColor: color,
        width: size,
        height: size,
        ...position,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="text-center text-white">
        <div className="font-bold text-xl md:text-3xl">{score}</div>
        <div className="text-xs md:text-sm font-medium max-w-[80%] mx-auto">{domain}</div>
      </div>

      {isHovered && (
        <div
          className="absolute bg-white text-gray-800 p-3 rounded-lg shadow-lg text-sm w-48 md:w-64 z-30"
          style={{
            top: "110%",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <p className="font-medium">{getDomainInsight(domain, score)}</p>
        </div>
      )}
    </div>
  )
}
