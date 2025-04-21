export type Domain =
  | "Spiritual Practice"
  | "Purpose & Meaning"
  | "Service & Contribution"
  | "Relationships & Community"
  | "Health & Wellbeing"
  | "Growth & Learning"

export type Phase = "screen" | "followup"

export interface Question {
  id: string
  domain: Domain
  phase: Phase
  text: string
  virtues: string[]
}

export interface DomainScore {
  domain: Domain
  score: number
  color: string
}

export interface VirtueScore {
  name: string
  score: number
  domain: Domain
}

export interface AssessmentResult {
  domainScores: DomainScore[]
  virtueScores: VirtueScore[]
  timestamp: string
}

export interface UserResponse {
  questionId: string
  answer: number // 1-5 scale
}
