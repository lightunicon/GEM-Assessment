"use client"

import type { DomainScore } from "@/types/assessment"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { getDomainInsight } from "@/utils/assessment-utils"

interface DomainDetailProps {
  domainScore: DomainScore
  onClose: () => void
}

export default function DomainDetail({ domainScore, onClose }: DomainDetailProps) {
  const { domain, score, color } = domainScore

  // Mock data for imbalanced attributes and behaviors
  const imbalancedAttributes = [
    { name: "Clarity", status: "Under-expressed" },
    { name: "Determination", status: "Over-expressed" },
  ]

  const linkedBehaviors = ["Difficulty making decisions", "Burnout from overcommitment", "Lack of follow-through"]

  const suggestedPractices = [
    "Daily reflection on priorities",
    "Setting boundaries on commitments",
    "Breaking goals into smaller steps",
  ]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold" style={{ color }}>
              {domain}
            </h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="mb-6">
            <div className="flex items-center mb-2">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-4"
                style={{ backgroundColor: color }}
              >
                {score}
              </div>
              <p className="text-lg">{getDomainInsight(domain, score)}</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Imbalanced Attributes</h3>
            <div className="space-y-2">
              {imbalancedAttributes.map((attr, index) => (
                <div key={index} className="flex items-center p-3 bg-gray-50 rounded-md">
                  <div className="font-medium">{attr.name}:</div>
                  <div className="ml-2 text-sm px-2 py-1 rounded-full bg-pink-100 text-pink-800">{attr.status}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Linked Behaviors</h3>
            <ul className="list-disc pl-5 space-y-1">
              {linkedBehaviors.map((behavior, index) => (
                <li key={index}>{behavior}</li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Suggested Practices</h3>
            <ul className="list-disc pl-5 space-y-1">
              {suggestedPractices.map((practice, index) => (
                <li key={index}>{practice}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex justify-end">
            <Button className="bg-blue-primary hover:bg-blue-primary/90" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
