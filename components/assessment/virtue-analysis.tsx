"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import type { VirtueScore } from "@/types/assessment"

interface VirtueAnalysisProps {
  virtue: VirtueScore
  index: number
}

export default function VirtueAnalysis({ virtue, index }: VirtueAnalysisProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Get description based on virtue name
  const getVirtueDescription = (virtueName: string) => {
    const descriptions: Record<string, string> = {
      Assertiveness: "The ability to express your needs and opinions clearly and confidently without aggression.",
      Authenticity: "Being true to your own personality, spirit, and character despite external pressures.",
      Beauty: "Appreciating and creating that which is aesthetically pleasing.",
      Caring: "Displaying kindness and concern for others.",
      Charity: "Generosity and helpfulness especially toward those in need.",
      Cleanliness: "The habit of keeping yourself and your surroundings clean.",
      Commitment: "Dedication to a cause, activity, or relationship.",
      Compassion: "Deep awareness of the suffering of others coupled with the wish to relieve it.",
      Confidence: "Belief in your abilities, qualities, and judgment.",
      Consideration: "Careful thought and sensitivity toward others.",
      Contentment: "A state of happiness and satisfaction.",
      Cooperation: "Working together toward a common goal.",
      Courage: "The ability to do something that frightens you.",
      Courtesy: "Polite behavior that shows respect for others.",
      Creativity: "Using imagination or original ideas to create something.",
      Detachment: "Freedom from bias or prejudice; emotional neutrality.",
      Diligence: "Careful and persistent work or effort.",
      Enthusiasm: "Intense and eager enjoyment, interest, or approval.",
      Excellence: "The quality of being outstanding or extremely good.",
      Faithfulness: "Loyal, constant, and steadfast.",
      Flexibility: "Willingness to change or compromise.",
      Forbearance: "Patient self-control; restraint and tolerance.",
      Forgiveness: "The action or process of forgiving or being forgiven.",
      Friendliness: "Being kind and pleasant to someone.",
      Generosity: "Readiness to give more of something than is necessary or expected.",
      Gentleness: "The quality of being kind, tender, or mild-mannered.",
      Grace: "Smoothness and elegance of movement; courteous goodwill.",
      Gratitude: "The quality of being thankful; readiness to show appreciation.",
      Helpfulness: "The property of providing useful assistance.",
      Honesty: "The quality of being honest and truthful.",
      Honor: "High respect; great esteem; adherence to what is right.",
      Hope: "A feeling of expectation and desire for a certain thing to happen.",
      Humility: "A modest view of one's own importance.",
      Idealism: "The practice of forming or pursuing ideals.",
      Integrity: "The quality of being honest and having strong moral principles.",
      Joyfulness: "Full of joy; very happy.",
      Justice: "Just behavior or treatment; fairness.",
      Kindness: "The quality of being friendly, generous, and considerate.",
      Love: "An intense feeling of deep affection.",
      Loyalty: "The quality of being loyal; a strong feeling of support or allegiance.",
      Mercy: "Compassion or forgiveness shown toward someone.",
      Modesty: "The quality of being unassuming or moderate in estimation of oneself.",
      Moderation: "The avoidance of excess or extremes.",
      Obedience: "Compliance with an order, request, or law.",
      Orderliness: "The quality of being neat, tidy, and methodical.",
      Patience: "The capacity to accept or tolerate delay, trouble, or suffering without getting angry or upset.",
      Peacefulness: "The state of being peaceful, calm, or tranquil.",
      Perseverance: "Persistence in doing something despite difficulty or delay in achieving success.",
      Purity: "Freedom from adulteration or contamination; innocence.",
      Purposefulness: "Having or showing determination or resolve.",
      Reliability: "The quality of being trustworthy or performing consistently well.",
      Respect: "A feeling of deep admiration for someone or something.",
      Responsibility: "The state or fact of having a duty to deal with something.",
      Reverence: "Deep respect for someone or something.",
      "Self-discipline": "The ability to control one's feelings and overcome weaknesses.",
      Service: "The action of helping or doing work for someone.",
      Tact: "Skill and sensitivity in dealing with others or with difficult issues.",
      Thankfulness: "Feeling or expressing gratitude; appreciative.",
    }

    return descriptions[virtueName] || "A quality that contributes to your character and well-being."
  }

  // Get recommendations based on score
  const getRecommendations = (score: number) => {
    if (score >= 8) {
      return "This is one of your strongest virtues. Consider how you can share this strength with others who might benefit from your example."
    } else if (score >= 6) {
      return "This virtue is well-developed. Continue to nurture it through regular practice and reflection."
    } else if (score >= 4) {
      return "This virtue is moderately developed. Look for opportunities to strengthen it in your daily life."
    } else {
      return "This virtue may need more attention. Consider specific practices that could help you develop this quality."
    }
  }

  return (
    <motion.div
      className="flex flex-col gap-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
        <div className="flex-grow">
          <div className="flex justify-between mb-1">
            <span className="text-sm font-medium">{virtue.name}</span>
            <span className="text-sm font-bold">{virtue.score.toFixed(1)}</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: "#ff03bc" }}
              initial={{ width: 0 }}
              animate={{ width: `${(virtue.score / 10) * 100}%` }}
              transition={{ duration: 1, delay: 0.2 + index * 0.03 }}
            ></motion.div>
          </div>
        </div>
      </div>

      {isExpanded && (
        <motion.div
          className="ml-14 mt-2 bg-gray-50 p-4 rounded-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-sm text-gray-700 mb-2">{getVirtueDescription(virtue.name)}</p>
          <p className="text-sm font-medium text-blue-primary">{getRecommendations(virtue.score)}</p>
        </motion.div>
      )}

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="ml-14 text-xs text-gray-500 hover:text-blue-primary transition-colors text-left"
      >
        {isExpanded ? "Show less" : "Learn more"}
      </button>
    </motion.div>
  )
}
