import type { UserResponse, LifeDomain, DomainScore, AssessmentResult } from "@/types/assessment"
import { screeningQuestions, followUpQuestions, domainColors } from "@/data/questions"

export const calculateDomainScores = (responses: UserResponse[]): DomainScore[] => {
  const domains: LifeDomain[] = [
    "Spiritual Practice",
    "Purpose & Meaning",
    "Service & Contribution",
    "Relationships & Community",
    "Health & Well-being",
    "Growth & Learning",
  ]

  return domains.map((domain) => {
    // Get all questions for this domain
    const domainQuestions = [...screeningQuestions, ...followUpQuestions].filter((q) => q.domain === domain)

    // Get responses for this domain
    const domainResponses = responses.filter((r) => domainQuestions.some((q) => q.id === r.questionId))

    // Calculate average score (1-5 scale)
    const validResponses = domainResponses.filter((r) => r.response !== 6) // Exclude N/A responses

    let score = 0
    if (validResponses.length > 0) {
      const sum = validResponses.reduce((acc, r) => acc + r.response, 0)
      score = sum / validResponses.length
    }

    // Convert to 0-100 scale
    const normalizedScore = Math.round((score / 5) * 100)

    return {
      domain,
      score: normalizedScore,
      color: domainColors[domain],
    }
  })
}

export const generateAssessmentResult = (responses: UserResponse[]): AssessmentResult => {
  return {
    domainScores: calculateDomainScores(responses),
    timestamp: new Date().toISOString(),
  }
}

export const shouldShowFollowUps = (domainResponses: UserResponse[]): boolean => {
  if (domainResponses.length === 0) return false

  // Calculate average score for the domain
  const validResponses = domainResponses.filter((r) => r.response !== 6) // Exclude N/A
  if (validResponses.length === 0) return false

  const sum = validResponses.reduce((acc, r) => acc + r.response, 0)
  const avg = sum / validResponses.length

  // Show follow-ups if average score is <= 2 or >= 4
  return avg <= 2 || avg >= 4
}

export const getDomainsNeedingFollowUp = (responses: UserResponse[]): LifeDomain[] => {
  const domains: LifeDomain[] = [
    "Spiritual Practice",
    "Purpose & Meaning",
    "Service & Contribution",
    "Relationships & Community",
    "Health & Well-being",
    "Growth & Learning",
  ]

  return domains.filter((domain) => {
    const domainQuestions = screeningQuestions.filter((q) => q.domain === domain)
    const domainResponses = responses.filter((r) => domainQuestions.some((q) => q.id === r.questionId))

    return shouldShowFollowUps(domainResponses)
  })
}

export const getDomainInsight = (domain: LifeDomain, score: number): string => {
  if (score <= 40) {
    switch (domain) {
      case "Spiritual Practice":
        return "Your spiritual practice needs attention and regular commitment."
      case "Purpose & Meaning":
        return "You may benefit from clarifying your life's purpose and direction."
      case "Service & Contribution":
        return "Finding ways to contribute to others could enhance your fulfillment."
      case "Relationships & Community":
        return "Your connections with others could use more nurturing and attention."
      case "Health & Well-being":
        return "Your physical and mental well-being needs more consistent care."
      case "Growth & Learning":
        return "Dedicating more time to personal growth would benefit you."
      default:
        return "This area needs attention and development."
    }
  } else if (score <= 70) {
    switch (domain) {
      case "Spiritual Practice":
        return "Your spiritual practice is developing but could be more consistent."
      case "Purpose & Meaning":
        return "You have some clarity about your purpose but could deepen it further."
      case "Service & Contribution":
        return "You contribute to others but could find more meaningful ways to serve."
      case "Relationships & Community":
        return "Your relationships are moderately healthy but could be strengthened."
      case "Health & Well-being":
        return "You attend to your well-being but have room for improvement."
      case "Growth & Learning":
        return "You value growth but could be more intentional about learning."
      default:
        return "This area is developing well but has room for growth."
    }
  } else {
    switch (domain) {
      case "Spiritual Practice":
        return "Your spiritual practice is strong and consistent."
      case "Purpose & Meaning":
        return "You have a clear sense of purpose that guides your actions."
      case "Service & Contribution":
        return "You contribute meaningfully to others and your community."
      case "Relationships & Community":
        return "Your relationships are nurturing and mutually supportive."
      case "Health & Well-being":
        return "You maintain excellent habits for your physical and mental health."
      case "Growth & Learning":
        return "You actively pursue growth and embrace new learning."
      default:
        return "This area is a strength for you."
    }
  }
}

export const getDomainScoreColor = (score: number): string => {
  if (score <= 40) return "text-red-500"
  if (score <= 70) return "text-yellow-500"
  return "text-green-500"
}
