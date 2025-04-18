"use client"
import type { DomainScore, LifeDomain } from "@/types/assessment"
import LifeDomainCircle from "./life-domain-circle"

interface SanctifiedLifeCircleProps {
  domainScores: DomainScore[]
  onDomainClick?: (domain: LifeDomain) => void
}

export default function SanctifiedLifeCircle({ domainScores, onDomainClick }: SanctifiedLifeCircleProps) {
  // Position the circles around the center
  const positions = [
    { top: "0%", left: "50%", transform: "translate(-50%, 0%)" },
    { top: "25%", right: "0%", transform: "translate(0%, -50%)" },
    { bottom: "0%", right: "25%", transform: "translate(0%, 0%)" },
    { bottom: "0%", left: "25%", transform: "translate(0%, 0%)" },
    { top: "25%", left: "0%", transform: "translate(0%, -50%)" },
    { top: "50%", left: "50%", transform: "translate(-50%, -50%)" },
  ]

  // Map domain scores to positions
  const domainPositions: Record<LifeDomain, any> = {
    "Spiritual Practice": positions[0],
    "Purpose & Meaning": positions[1],
    "Service & Contribution": positions[2],
    "Relationships & Community": positions[3],
    "Health & Well-being": positions[4],
    "Growth & Learning": positions[5],
  }

  return (
    <div className="relative w-full max-w-[500px] aspect-square mx-auto">
      {/* Center circle */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 bg-white rounded-full flex items-center justify-center shadow-sm z-0">
        <div className="text-center">
          <div className="text-sm font-medium text-gray-500">Your</div>
          <div className="font-bold text-lg">Sanctified Life</div>
        </div>
      </div>

      {/* Domain circles */}
      {domainScores.map((score) => (
        <LifeDomainCircle
          key={score.domain}
          domainScore={score}
          position={domainPositions[score.domain]}
          size="120px"
          onClick={() => onDomainClick && onDomainClick(score.domain)}
        />
      ))}
    </div>
  )
}
