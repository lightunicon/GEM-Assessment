export interface Question {
  id: string
  domain: LifeDomain
  phase: "screen" | "followup"
  text: string
}

export type LifeDomain =
  | "Spiritual Practice"
  | "Purpose & Meaning"
  | "Service & Contribution"
  | "Relationships & Community"
  | "Health & Well-being"
  | "Growth & Learning"

export interface DomainScore {
  domain: LifeDomain
  score: number
  color: string
}

export interface AssessmentResult {
  domainScores: DomainScore[]
  timestamp: string
}

export interface UserResponse {
  questionId: string
  response: number // 1-5 scale, 6 for N/A
}
