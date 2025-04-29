"use client"
import { Card, CardContent } from "@/components/ui/card"

interface WellnessGaugeProps {
  domainScores?: {
    domain: string
    score: number
    color: string
  }[]
}

export default function WellnessGauge({ domainScores }: WellnessGaugeProps) {
  // Use provided domain scores or fallback to default values
  // Reverse the order of domains to match the results page
  const values = domainScores
    ? Object.fromEntries(
        domainScores
          .slice()
          .reverse()
          .map((item) => [item.domain, item.score]),
      )
    : {
        "Spiritual Practice": 1.0,
        "Purpose & Meaning": 2.0,
        "Service & Contribution": 1.0,
        "Human Connection": 3.0,
        "Health & Wellbeing": 3.0,
        "Growth & Learning": 2.5,
      }

  const categories = Object.keys(values)
  const maxValue = 5.0 // Update max value to 5 instead of 10

  // Colors for each category (from outside to inside)
  const colors = domainScores
    ? domainScores
        .slice()
        .reverse()
        .map((item) => item.color)
    : [
        "#eac305", // Yellow for Spiritual Practice
        "#f27364", // Orange/Red for Purpose & Meaning
        "#e958bb", // Pink for Service & Contribution
        "#b64ff6", // Purple for Human Connection
        "#3ac1bf", // Teal for Health & Wellbeing
        "#3d93d4", // Blue for Growth & Learning
      ]

  return (
    <Card className="w-full mx-auto border-none !shadow-none">
      <CardContent className="flex flex-col items-center">
        <div className="relative w-[450px] h-[450px]">
          <div className="w-1/2 h-1/2 absolute left-0 top-0 flex flex-col gap-1 text-[0.9rem] leading-[1.25rem] pt-[11px] pr-[1.5rem] text-right">
            {categories.map((category, index) => (
              <p key={category} className="font-medium">
                {category} | <span className="font-bold">{values[category as keyof typeof values].toFixed(1)}</span>
              </p>
            ))}
          </div>
          <svg viewBox="0 0 200 200" className="w-full h-full rotate-90">
            {/* Concentric circular arcs */}
            {categories.map((category, index) => {
              const radius = 90 - index * 10 // Decreasing radius for inner circles
              const valuePercentage = values[category as keyof typeof values] / maxValue
              const circumference = 2 * Math.PI * radius
              const strokeDasharray = `${circumference * valuePercentage} ${circumference * (1 - valuePercentage)}`
              const backCirclePercentage = 3.75 / maxValue
              const backCircleDasharray = `${circumference * backCirclePercentage} ${circumference * (1 - backCirclePercentage)}`
              const inCirclePercentage = (values[category as keyof typeof values] * 0.75) / maxValue
              const inCircleDasharray = `${circumference * inCirclePercentage} ${circumference * (1 - inCirclePercentage)}`

              return (
                <g key={`arc-${category}`}>
                  {/* Background gray circle */}
                  <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke="#ECECEC"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={backCircleDasharray}
                    strokeDashoffset={circumference * 0.25}
                    transform="rotate(-90 100 100)"
                  />

                  {/* Colored value arc */}
                  <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke={colors[index]}
                    strokeWidth="6"
                    strokeDasharray={inCircleDasharray}
                    strokeDashoffset={circumference * 0.25} // Start from the top
                    strokeLinecap="round"
                    transform="rotate(-90 100 100)" // Rotate to start from the top
                  />
                </g>
              )
            })}
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}
