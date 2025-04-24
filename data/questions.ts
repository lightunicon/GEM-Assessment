import type { Domain, Question } from "@/types/assessment"

export const DOMAINS: Domain[] = [
  "Growth & Learning",
  "Health & Wellbeing",
  "Human Connection",
  "Service & Contribution",
  "Purpose & Meaning",
  "Spiritual Practice",
]

export const DOMAIN_COLORS: Record<Domain, string> = {
  "Growth & Learning": "#3d93d4", // Blue
  "Health & Wellbeing": "#3ac1bf", // Teal
  "Human Connection": "#b64ff6", // Purple
  "Service & Contribution": "#e958bb", // Pink
  "Purpose & Meaning": "#f27364", // Red
  "Spiritual Practice": "#eac305", // Yellow
}

export const DOMAIN_DESCRIPTIONS: Record<Domain, string> = {
  "Growth & Learning": "Your commitment to development and new experiences",
  "Health & Wellbeing": "Your physical, mental, and emotional balance",
  "Human Connection": "Your connections with others and sense of belonging",
  "Service & Contribution": "How you give back and make a difference",
  "Purpose & Meaning": "Your sense of direction and significance in life",
  "Spiritual Practice": "Your connection to something greater than yourself",
}

export const screeningQuestions: Question[] = [
  // Growth & Learning
  {
    id: "Q1",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I spend time regularly learning new skills or ideas",
    virtues: ["Curiosity", "Diligence"],
  },
  {
    id: "Q2",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I welcome challenges as chances to improve",
    virtues: ["Courage", "Resilience"],
  },
  {
    id: "Q3",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I keep an open mind when I encounter new perspectives",
    virtues: ["Flexibility", "Curiosity"],
  },
  {
    id: "Q4",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I set aside time for ongoing personal development",
    virtues: ["Commitment", "Discipline"],
  },
  {
    id: "Q5",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I apply what I learn to real-world situations",
    virtues: ["Practicality", "Wisdom"],
  },
  {
    id: "Q6",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I seek honest feedback to refine myself",
    virtues: ["Humility", "Open-mindedness"],
  },
  {
    id: "Q7",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I reevaluate my approach when I hit a roadblock",
    virtues: ["Adaptability", "Wisdom"],
  },
  {
    id: "Q8",
    domain: "Growth & Learning",
    phase: "screen",
    text: "I feel excitement when discovering something unfamiliar",
    virtues: ["Enthusiasm", "Wonder"],
  },

  // Health & Wellbeing
  {
    id: "Q9",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I follow a balanced routine of movement and nutrition",
    virtues: ["Discipline", "Self-care"],
  },
  {
    id: "Q10",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I notice my body's signals and respond to them",
    virtues: ["Mindfulness", "Adaptability"],
  },
  {
    id: "Q11",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I use healthy habits to manage stress",
    virtues: ["Resilience", "Self-regulation"],
  },
  {
    id: "Q12",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I practice self-care before I reach burnout",
    virtues: ["Self-compassion", "Wisdom"],
  },
  {
    id: "Q13",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I balance work demands with personal needs",
    virtues: ["Moderation", "Boundaries"],
  },
  {
    id: "Q14",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I seek support when my well-being dips",
    virtues: ["Humility", "Wisdom"],
  },
  {
    id: "Q15",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I have a healthy rest and sleep schedule",
    virtues: ["Discipline", "Self-care"],
  },
  {
    id: "Q16",
    domain: "Health & Wellbeing",
    phase: "screen",
    text: "I prioritize habits that sustain my long-term health",
    virtues: ["Foresight", "Self-discipline"],
  },

  // Human Connection
  {
    id: "Q17",
    domain: "Human Connection",
    phase: "screen",
    text: "I make time for deep connections with friends or family",
    virtues: ["Presence", "Attentiveness"],
  },
  {
    id: "Q18",
    domain: "Human Connection",
    phase: "screen",
    text: "I take time to listen when someone shares their concerns",
    virtues: ["Empathy", "Patience"],
  },
  {
    id: "Q19",
    domain: "Human Connection",
    phase: "screen",
    text: "I seek to understand before offering my own view",
    virtues: ["Open-mindedness", "Fairness"],
  },
  {
    id: "Q20",
    domain: "Human Connection",
    phase: "screen",
    text: "People know they can count on me for help",
    virtues: ["Reliability", "Trustworthiness"],
  },
  {
    id: "Q21",
    domain: "Human Connection",
    phase: "screen",
    text: "I address conflicts directly yet respectfully",
    virtues: ["Courage", "Respect"],
  },
  {
    id: "Q22",
    domain: "Human Connection",
    phase: "screen",
    text: "I recognize that challenges in relationships help me to grow",
    virtues: ["Wisdom", "Humility"],
  },
  {
    id: "Q23",
    domain: "Human Connection",
    phase: "screen",
    text: "I adjust how I communicate based on the needs of others",
    virtues: ["Adaptability", "Empathy"],
  },
  {
    id: "Q24",
    domain: "Human Connection",
    phase: "screen",
    text: "I feel a genuine sense of belonging in my social circles",
    virtues: ["Authenticity", "Connection"],
  },

  // Service & Contribution
  {
    id: "Q25",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I look for ways to use my skills to help others",
    virtues: ["Generosity", "Service"],
  },
  {
    id: "Q26",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I feel fulfilled when I make a positive impact",
    virtues: ["Compassion", "Empathy"],
  },
  {
    id: "Q27",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I make small acts of kindness a natural rhythm of my life",
    virtues: ["Kindness", "Thoughtfulness"],
  },
  {
    id: "Q28",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I balance serving others with caring for myself",
    virtues: ["Self-care", "Boundaries"],
  },
  {
    id: "Q29",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I take initiative to support my community's needs",
    virtues: ["Responsibility", "Citizenship"],
  },
  {
    id: "Q30",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I contribute without expecting praise in return",
    virtues: ["Humility", "Selflessness"],
  },
  {
    id: "Q31",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I adjust how I help others when I notice it may cause unintended harm",
    virtues: ["Wisdom", "Discernment"],
  },
  {
    id: "Q32",
    domain: "Service & Contribution",
    phase: "screen",
    text: "I believe helping others is central to my personal growth",
    virtues: ["Selflessness", "Humility"],
  },

  // Purpose & Meaning
  {
    id: "Q33",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I have a clear sense of why I do the work I do",
    virtues: ["Purposefulness", "Clarity"],
  },
  {
    id: "Q34",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I check that new projects align with my deeper sense of purpose",
    virtues: ["Discernment", "Focus"],
  },
  {
    id: "Q35",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I regularly reflect on what gives my life meaning",
    virtues: ["Reflection", "Mindfulness"],
  },
  {
    id: "Q36",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I feel energized when working toward something I deeply care about",
    virtues: ["Passion", "Enthusiasm"],
  },
  {
    id: "Q37",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "My core values shape how I allocate my time",
    virtues: ["Integrity", "Authenticity"],
  },
  {
    id: "Q38",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I revisit my goals to ensure they still matter to me",
    virtues: ["Reflection", "Adaptability"],
  },
  {
    id: "Q39",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I see setbacks as opportunities to better understand my purpose",
    virtues: ["Resilience", "Wisdom"],
  },
  {
    id: "Q40",
    domain: "Purpose & Meaning",
    phase: "screen",
    text: "I feel driven by more than just material things",
    virtues: ["Transcendence", "Contentment"],
  },

  // Spiritual Practice
  {
    id: "Q41",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "I set aside regular time for a spiritual practice that grounds me",
    virtues: ["Prayerfulness", "Discipline"],
  },
  {
    id: "Q42",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "When life feels chaotic, I pause to regain inner calm",
    virtues: ["Mindfulness", "Serenity"],
  },
  {
    id: "Q43",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "I feel a sense of awe when I connect with something greater than myself",
    virtues: ["Reverence", "Gratitude"],
  },
  {
    id: "Q44",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "I turn to my centering routine when I face tough choices",
    virtues: ["Discernment", "Wisdom"],
  },
  {
    id: "Q45",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "My daily habits include moments of quiet presence",
    virtues: ["Mindfulness", "Presence"],
  },
  {
    id: "Q46",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "I share insights from my practice to inspire others",
    virtues: ["Compassion", "Service"],
  },
  {
    id: "Q47",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "I adapt my grounding routine when my schedule changes",
    virtues: ["Flexibility", "Commitment"],
  },
  {
    id: "Q48",
    domain: "Spiritual Practice",
    phase: "screen",
    text: "I trust my inner compass to guide my decisions",
    virtues: ["Faith", "Intuition"],
  },
]

export const followupQuestions: Question[] = [
  // Growth & Learning
  {
    id: "Q49",
    domain: "Growth & Learning",
    phase: "followup",
    text: "I drop new skills at the first sign of difficulty",
    virtues: ["Perseverance", "Grit"],
  },
  {
    id: "Q50",
    domain: "Growth & Learning",
    phase: "followup",
    text: "I reject ideas that challenge my current beliefs",
    virtues: ["Open-mindedness", "Intellectual humility"],
  },
  {
    id: "Q51",
    domain: "Growth & Learning",
    phase: "followup",
    text: "I learn only when success seems guaranteed",
    virtues: ["Courage", "Risk-taking"],
  },
  {
    id: "Q52",
    domain: "Growth & Learning",
    phase: "followup",
    text: "I resist feedback, seeing it as criticism",
    virtues: ["Humility", "Receptivity"],
  },
  {
    id: "Q53",
    domain: "Growth & Learning",
    phase: "followup",
    text: "I only develop skills that offer immediate payoff",
    virtues: ["Patience", "Long-term thinking"],
  },

  // Health & Wellbeing
  {
    id: "Q54",
    domain: "Health & Wellbeing",
    phase: "followup",
    text: "I ignore my body's warning signs and power through",
    virtues: ["Self-awareness", "Self-care"],
  },
  {
    id: "Q55",
    domain: "Health & Wellbeing",
    phase: "followup",
    text: "I reward myself with unhealthy choices when stressed",
    virtues: ["Self-discipline", "Self-compassion"],
  },
  {
    id: "Q56",
    domain: "Health & Wellbeing",
    phase: "followup",
    text: "I skip self-care if it conflicts with other demands",
    virtues: ["Boundaries", "Self-respect"],
  },
  {
    id: "Q57",
    domain: "Health & Wellbeing",
    phase: "followup",
    text: "I feel overwhelmed by routines and abandon them quickly",
    virtues: ["Consistency", "Patience"],
  },
  {
    id: "Q58",
    domain: "Health & Wellbeing",
    phase: "followup",
    text: "I rely on quick fixes instead of lasting solutions",
    virtues: ["Foresight", "Discipline"],
  },

  // Human Connection
  {
    id: "Q59",
    domain: "Human Connection",
    phase: "followup",
    text: "I hold back my true feelings to avoid conflict",
    virtues: ["Courage", "Authenticity"],
  },
  {
    id: "Q60",
    domain: "Human Connection",
    phase: "followup",
    text: "I distance myself when I fear I'll let others down",
    virtues: ["Vulnerability", "Self-compassion"],
  },
  {
    id: "Q61",
    domain: "Human Connection",
    phase: "followup",
    text: "I struggle to ask others for help when I need it",
    virtues: ["Humility", "Trust"],
  },
  {
    id: "Q62",
    domain: "Human Connection",
    phase: "followup",
    text: "I get defensive instead of hearing constructive feedback",
    virtues: ["Openness", "Humility"],
  },
  {
    id: "Q63",
    domain: "Human Connection",
    phase: "followup",
    text: "I avoid social events for fear of not fitting in",
    virtues: ["Courage", "Self-acceptance"],
  },

  // Service & Contribution
  {
    id: "Q64",
    domain: "Service & Contribution",
    phase: "followup",
    text: "I help only when asked, rather than looking for needs",
    virtues: ["Initiative", "Attentiveness"],
  },
  {
    id: "Q65",
    domain: "Service & Contribution",
    phase: "followup",
    text: "I feel resentful after giving my time or energy",
    virtues: ["Boundaries", "Generosity"],
  },
  {
    id: "Q66",
    domain: "Service & Contribution",
    phase: "followup",
    text: "I avoid serving people I don't immediately relate to",
    virtues: ["Compassion", "Open-mindedness"],
  },
  {
    id: "Q67",
    domain: "Service & Contribution",
    phase: "followup",
    text: "I second-guess whether my contributions really matter",
    virtues: ["Faith", "Confidence"],
  },
  {
    id: "Q68",
    domain: "Service & Contribution",
    phase: "followup",
    text: "I neglect my own needs in service and then burn out",
    virtues: ["Self-care", "Balance"],
  },

  // Purpose & Meaning
  {
    id: "Q69",
    domain: "Purpose & Meaning",
    phase: "followup",
    text: "I change my goals so often that I lose momentum",
    virtues: ["Commitment", "Focus"],
  },
  {
    id: "Q70",
    domain: "Purpose & Meaning",
    phase: "followup",
    text: "I question my purpose when tasks feel mundane",
    virtues: ["Patience", "Perspective"],
  },
  {
    id: "Q71",
    domain: "Purpose & Meaning",
    phase: "followup",
    text: "I base my self-worth solely on achievements",
    virtues: ["Self-acceptance", "Balance"],
  },
  {
    id: "Q72",
    domain: "Purpose & Meaning",
    phase: "followup",
    text: "I feel aimless despite having clear targets",
    virtues: ["Passion", "Alignment"],
  },
  {
    id: "Q73",
    domain: "Purpose & Meaning",
    phase: "followup",
    text: "I push through work even when it no longer inspires me",
    virtues: ["Authenticity", "Courage"],
  },

  // Spiritual Practice
  {
    id: "Q74",
    domain: "Spiritual Practice",
    phase: "followup",
    text: "I only ground myself when I feel overwhelmed, not as a habit",
    virtues: ["Consistency", "Discipline"],
  },
  {
    id: "Q75",
    domain: "Spiritual Practice",
    phase: "followup",
    text: "My routine feels hollow unless I'm perfectly focused",
    virtues: ["Self-compassion", "Acceptance"],
  },
  {
    id: "Q76",
    domain: "Spiritual Practice",
    phase: "followup",
    text: "I struggle to find meaning in moments of silence",
    virtues: ["Patience", "Presence"],
  },
  {
    id: "Q77",
    domain: "Spiritual Practice",
    phase: "followup",
    text: "I stick to rituals even if they no longer resonate",
    virtues: ["Authenticity", "Adaptability"],
  },
  {
    id: "Q78",
    domain: "Spiritual Practice",
    phase: "followup",
    text: "I doubt the value of my practice when it's hard to maintain",
    virtues: ["Faith", "Perseverance"],
  },
]

export const allQuestions = [...screeningQuestions, ...followupQuestions]
