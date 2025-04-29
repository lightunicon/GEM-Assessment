import { DOMAINS, DOMAIN_COLORS, allQuestions } from "@/data/questions"
import type { AssessmentResult, Domain, DomainScore, UserResponse, VirtueScore } from "@/types/assessment"

// Fix 6: Update calculation algorithms to ensure maximum score value doesn't exceed 5 points

export function calculateDomainScores(responses: UserResponse[]): DomainScore[] {
  const domainScores: DomainScore[] = []

  // Group responses by domain
  const domainResponses: Record<Domain, number[]> = {} as Record<Domain, number[]>

  // Initialize domains with empty arrays
  DOMAINS.forEach((domain) => {
    domainResponses[domain] = []
  })

  // Add responses to their respective domains
  responses.forEach((response) => {
    const question = allQuestions.find((q) => q.id === response.questionId)
    if (question) {
      domainResponses[question.domain].push(response.answer)
    }
  })

  // Calculate average score for each domain
  DOMAINS.forEach((domain) => {
    const scores = domainResponses[domain]
    const average = scores.length > 0 ? scores.reduce((sum, score) => sum + score, 0) / scores.length : 0

    // Scale to 0-5 range (instead of 0-10)
    const scaledScore = Math.min(5, Math.round(average * 10) / 10)

    domainScores.push({
      domain,
      score: scaledScore,
      color: DOMAIN_COLORS[domain],
    })
  })

  return domainScores
}

export function calculateVirtueScores(responses: UserResponse[]): VirtueScore[] {
  // Create a map to store virtue scores
  const virtueScores: Map<string, { total: number; count: number; domain: Domain }> = new Map()

  // Process each response
  responses.forEach((response) => {
    const question = allQuestions.find((q) => q.id === response.questionId)
    if (question && question.virtues) {
      // For each virtue associated with this question, add the response score
      question.virtues.forEach((virtue) => {
        const existingScore = virtueScores.get(virtue)
        if (existingScore) {
          existingScore.total += response.answer
          existingScore.count += 1
        } else {
          virtueScores.set(virtue, {
            total: response.answer,
            count: 1,
            domain: question.domain,
          })
        }
      })
    }
  })

  // Convert the map to an array of VirtueScore objects
  const result: VirtueScore[] = []
  virtueScores.forEach((data, virtue) => {
    // Calculate average score and scale to 0-5 (instead of 0-10)
    const averageScore = data.count > 0 ? data.total / data.count : 0
    result.push({
      name: virtue,
      score: Math.min(5, Math.round(averageScore * 10) / 10), // Cap at 5 and round to 1 decimal place
      domain: data.domain,
    })
  })

  // Sort by score in descending order
  return result.sort((a, b) => b.score - a.score)
}

export function createAssessmentResult(responses: UserResponse[]): AssessmentResult {
  return {
    domainScores: calculateDomainScores(responses),
    virtueScores: calculateVirtueScores(responses),
    timestamp: new Date().toISOString(),
  }
}

export function getDomainFollowupThreshold(domainScore: number): boolean {
  // Trigger follow-up questions if domain score is <= 2 or >= 4
  return domainScore <= 2 || domainScore >= 4
}

export function getScoreColor(score: number): string {
  if (score <= 2) return "text-red-500"
  if (score <= 3.5) return "text-yellow-500"
  return "text-green-500"
}
