import type { Domain, Question } from "@/types/assessment"

export const DOMAINS: Domain[] = [
  "Spiritual Practice",
  "Purpose & Meaning",
  "Service & Contribution",
  "Relationships & Community",
  "Health & Wellbeing",
  "Growth & Learning",
]

export const DOMAIN_COLORS: Record<Domain, string> = {
  "Spiritual Practice": "#eac305", // Yellow
  "Purpose & Meaning": "#f27364", // Red
  "Service & Contribution": "#e958bb", // Pink
  "Relationships & Community": "#b64ff6", // Purple
  "Health & Wellbeing": "#3ac1bf", // Teal
  "Growth & Learning": "#3d93d4", // Blue
}

export const DOMAIN_DESCRIPTIONS: Record<Domain, string> = {
  "Spiritual Practice": "Your connection to something greater than yourself",
  "Purpose & Meaning": "Your sense of direction and significance in life",
  "Service & Contribution": "How you give back and make a difference",
  "Relationships & Community": "Your connections with others and sense of belonging",
  "Health & Wellbeing": "Your physical, mental, and emotional balance",
  "Growth & Learning": "Your commitment to development and new experiences",
}

export const screeningQuestions: Question[] = [
  // Spiritual Practice
  {
    id: "Q1",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "I set aside regular time for a practice that helps me feel centered.",
    virtues: ["Prayerfulness", "Reverence"],
  },
  {
    id: "Q2",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "When I'm stressed, a quiet routine helps me regain calm.",
    virtues: ["Mindfulness", "Serenity"],
  },
  {
    id: "Q3",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "I feel a sense of awe or respect when I pause and notice life around me.",
    virtues: ["Reverence", "Gratitude"],
  },
  {
    id: "Q4",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "I turn to my centering practice when I face a tough decision.",
    virtues: ["Discernment", "Wisdom"],
  },
  {
    id: "Q5",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "My daily routine includes something that connects me to a deeper purpose.",
    virtues: ["Devotion", "Purposefulness"],
  },
  {
    id: "Q6",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "I share insights from my practice to help others find calm.",
    virtues: ["Compassion", "Service"],
  },

  // Purpose & Meaning
  {
    id: "Q7",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I have a clear sense of why I do the work I do.",
    virtues: ["Purposefulness", "Clarity"],
  },
  {
    id: "Q8",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I check that new projects align with my long-term goals.",
    virtues: ["Discernment", "Focus"],
  },
  {
    id: "Q9",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I regularly reflect on what gives my life meaning.",
    virtues: ["Reflection", "Mindfulness"],
  },
  {
    id: "Q10",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I feel energized when working toward something I truly care about.",
    virtues: ["Passion", "Enthusiasm"],
  },
  {
    id: "Q11",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I set and revisit goals to stay on track.",
    virtues: ["Discipline", "Perseverance"],
  },
  {
    id: "Q12",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "My values guide how I spend my time and energy.",
    virtues: ["Integrity", "Authenticity"],
  },

  // Service & Contribution
  {
    id: "Q13",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I look for ways to share my skills or time to help others.",
    virtues: ["Generosity", "Service"],
  },
  {
    id: "Q14",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I feel fulfilled when I support someone else's needs.",
    virtues: ["Compassion", "Empathy"],
  },
  {
    id: "Q15",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I make small acts of helpfulness part of my routine.",
    virtues: ["Kindness", "Thoughtfulness"],
  },
  {
    id: "Q16",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I use my talents to contribute to my community.",
    virtues: ["Responsibility", "Citizenship"],
  },
  {
    id: "Q17",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I believe helping others is central to my personal growth.",
    virtues: ["Selflessness", "Humility"],
  },
  {
    id: "Q18",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I balance serving others with my own needs.",
    virtues: ["Self-care", "Boundaries"],
  },

  // Relationships & Community
  {
    id: "Q19",
    domain: "Relationships & Community",
    phase: "screen",
    text: "I make time to connect deeply with friends or family.",
    virtues: ["Presence", "Attentiveness"],
  },
  {
    id: "Q20",
    domain: "Relationships & Community",
    phase: "screen",
    text: "I practice active listening when someone shares a problem.",
    virtues: ["Empathy", "Patience"],
  },
  {
    id: "Q21",
    domain: "Relationships & Community",
    phase: "screen",
    text: "I seek to understand others' perspectives before judging.",
    virtues: ["Open-mindedness", "Fairness"],
  },
  {
    id: "Q22",
    domain: "Relationships & Community",
    phase: "screen",
    text: "People in my circle know they can rely on me.",
    virtues: ["Reliability", "Trustworthiness"],
  },
  {
    id: "Q23",
    domain: "Relationships & Community",
    phase: "screen",
    text: "I work to maintain harmony in my relationships.",
    virtues: ["Peacemaking", "Diplomacy"],
  },
  {
    id: "Q24",
    domain: "Relationships & Community",
    phase: "screen",
    text: "I invest effort in relationships that help us both grow.",
    virtues: ["Reciprocity", "Commitment"],
  },

  // Health & Wellbeing
  {
    id: "Q25",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I stick to a regular routine of movement, rest, and healthy eating.",
    virtues: ["Discipline", "Self-care"],
  },
  {
    id: "Q26",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I pay attention to my body's signals and adjust accordingly.",
    virtues: ["Mindfulness", "Adaptability"],
  },
  {
    id: "Q27",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I use healthy habits to manage stress.",
    virtues: ["Resilience", "Self-regulation"],
  },
  {
    id: "Q28",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I practice self-care to maintain my energy and mood.",
    virtues: ["Self-compassion", "Balance"],
  },
  {
    id: "Q29",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I seek support if I notice my well-being slipping.",
    virtues: ["Humility", "Wisdom"],
  },
  {
    id: "Q30",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I balance work and rest to sustain my health.",
    virtues: ["Moderation", "Boundaries"],
  },

  // Growth & Learning
  {
    id: "Q31",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I spend regular time learning new skills or knowledge.",
    virtues: ["Curiosity", "Diligence"],
  },
  {
    id: "Q32",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I embrace challenges as chances to improve.",
    virtues: ["Courage", "Resilience"],
  },
  {
    id: "Q33",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I welcome feedback to refine my understanding.",
    virtues: ["Humility", "Open-mindedness"],
  },
  {
    id: "Q34",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I keep an open mind when I encounter new ideas.",
    virtues: ["Flexibility", "Curiosity"],
  },
  {
    id: "Q35",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I set aside time for personal or professional development.",
    virtues: ["Commitment", "Discipline"],
  },
  {
    id: "Q36",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I feel excited when I discover something new.",
    virtues: ["Enthusiasm", "Wonder"],
  },
]

export const followupQuestions: Question[] = [
  // Spiritual Practice
  {
    id: "Q37",
    domain: "Spiritual Practice",
    phase: "followup",
    text: "I skip my centering practice when life gets busy.",
    virtues: ["Discipline", "Prioritization"],
  },
  {
    id: "Q38",
    domain: "Spiritual Practice",
    phase: "followup",
    text: "I follow my routine even when it feels empty.",
    virtues: ["Authenticity", "Adaptability"],
  },
  {
    id: "Q49",
    domain: "Spiritual Practice",
    phase: "followup",
    text: "I practice only when I'm feeling low or stressed.",
    virtues: ["Consistency", "Devotion"],
  },
  {
    id: "Q50",
    domain: "Spiritual Practice",
    phase: "followup",
    text: "I stick to rituals without thinking why.",
    virtues: ["Mindfulness", "Intentionality"],
  },

  // Purpose & Meaning
  {
    id: "Q39",
    domain: "Purpose & Meaning",
    phase: "followup",
    text: "I change goals so often I never finish.",
    virtues: ["Commitment", "Focus"],
  },
  {
    id: "Q40",
    domain: "Purpose & Meaning",
    phase: "followup",
    text: "I lose motivation if I don't see quick progress.",
    virtues: ["Patience", "Perseverance"],
  },
  {
    id: "Q51",
    domain: "Purpose & Meaning",
    phase: "followup",
    text: "I base my worth only on meeting my targets.",
    virtues: ["Self-acceptance", "Balance"],
  },
  {
    id: "Q52",
    domain: "Purpose & Meaning",
    phase: "followup",
    text: "I feel aimless even when I have clear goals.",
    virtues: ["Passion", "Alignment"],
  },

  // Service & Contribution
  {
    id: "Q41",
    domain: "Service & Contribution",
    phase: "followup",
    text: "I overcommit in helping and then burn out.",
    virtues: ["Boundaries", "Self-care"],
  },
  {
    id: "Q42",
    domain: "Service & Contribution",
    phase: "followup",
    text: "I wait for permission before offering to help.",
    virtues: ["Initiative", "Confidence"],
  },
  {
    id: "Q53",
    domain: "Service & Contribution",
    phase: "followup",
    text: "I help but secretly resent the time it takes.",
    virtues: ["Authenticity", "Generosity"],
  },
  {
    id: "Q54",
    domain: "Service & Contribution",
    phase: "followup",
    text: "I serve only if I expect recognition.",
    virtues: ["Humility", "Selflessness"],
  },

  // Relationships & Community
  {
    id: "Q43",
    domain: "Relationships & Community",
    phase: "followup",
    text: "I avoid important conversations to keep peace.",
    virtues: ["Courage", "Honesty"],
  },
  {
    id: "Q44",
    domain: "Relationships & Community",
    phase: "followup",
    text: "I hesitate to ask for help when I need it.",
    virtues: ["Vulnerability", "Humility"],
  },
  {
    id: "Q55",
    domain: "Relationships & Community",
    phase: "followup",
    text: "I keep people at a distance to avoid being hurt.",
    virtues: ["Trust", "Courage"],
  },
  {
    id: "Q56",
    domain: "Relationships & Community",
    phase: "followup",
    text: "I focus on others' needs and ignore my own.",
    virtues: ["Self-respect", "Balance"],
  },

  // Health & Wellbeing
  {
    id: "Q45",
    domain: "Health & Wellbeing",
    phase: "followup",
    text: "I push through illness instead of resting.",
    virtues: ["Self-compassion", "Wisdom"],
  },
  {
    id: "Q46",
    domain: "Health & Wellbeing",
    phase: "followup",
    text: "I reward myself with unhealthy treats after stress.",
    virtues: ["Self-discipline", "Self-care"],
  },
  {
    id: "Q57",
    domain: "Health & Wellbeing",
    phase: "followup",
    text: "I ignore my mental health, thinking I can handle anything.",
    virtues: ["Self-awareness", "Humility"],
  },
  {
    id: "Q58",
    domain: "Health & Wellbeing",
    phase: "followup",
    text: "I rely on quick fixes rather than steady routines.",
    virtues: ["Patience", "Consistency"],
  },

  // Growth & Learning
  {
    id: "Q47",
    domain: "Growth & Learning",
    phase: "followup",
    text: "I abandon new projects if they become too hard.",
    virtues: ["Perseverance", "Grit"],
  },
  {
    id: "Q48",
    domain: "Growth & Learning",
    phase: "followup",
    text: "I refuse to consider facts that challenge my beliefs.",
    virtues: ["Open-mindedness", "Intellectual humility"],
  },
  {
    id: "Q59",
    domain: "Growth & Learning",
    phase: "followup",
    text: "I only learn what comes easily—avoid what's tough.",
    virtues: ["Courage", "Determination"],
  },
  {
    id: "Q60",
    domain: "Growth & Learning",
    phase: "followup",
    text: "I give up quickly when I don't see instant results.",
    virtues: ["Patience", "Persistence"],
  },
]

export const allQuestions = [...screeningQuestions, ...followupQuestions]
