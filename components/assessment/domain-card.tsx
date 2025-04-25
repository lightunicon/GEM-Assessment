"use client"

import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"
import Link from "next/link"
import type { DomainScore } from "@/types/assessment"

// Update the domain icons to match the new domain names

// Domain icons components
const SpiritualIcon = () => (
  <svg width="64" height="65" viewBox="0 0 64 65" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M46.1094 31.9648C46.1094 39.5025 39.9977 45.6143 32.46 45.6143C24.9223 45.6143 18.8106 39.5025 18.8106 31.9648H5.16113C5.16113 47.0402 17.3819 59.2637 32.46 59.2637C47.5381 59.2637 59.7589 47.0429 59.7589 31.9648H46.1094Z"
      fill="currentColor"
    />
    <path
      d="M41.7437 18.5277C41.7437 23.6549 37.5874 27.8112 32.4603 27.8112C27.3331 27.8112 23.1768 23.6549 23.1768 18.5277C23.1768 13.4005 32.4603 5.10718 32.4603 5.10718C32.4603 5.10718 41.7437 13.4005 41.7437 18.5277Z"
      fill="currentColor"
    />
  </svg>
)

const PurposeIcon = () => (
  <svg width="64" height="65" viewBox="0 0 64 65" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M32.5169 4.78296C17.4107 4.78296 5.16211 17.0288 5.16211 32.1378C5.16211 47.2468 17.4079 59.4926 32.5169 59.4926C47.6259 59.4926 59.8718 47.2468 59.8718 32.1378C59.8718 17.0288 47.6259 4.78296 32.5169 4.78296ZM32.5169 45.8152C24.9638 45.8152 18.8395 39.6909 18.8395 32.1378C18.8395 24.5847 24.9638 18.4604 32.5169 18.4604C40.0701 18.4604 46.1944 24.5847 46.1944 32.1378C46.1944 39.6909 40.0701 45.8152 32.5169 45.8152Z"
      fill="currentColor"
    />
  </svg>
)

const ServiceIcon = () => (
  <svg width="64" height="65" viewBox="0 0 64 65" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M32.291 64.0518C47.3663 64.0518 59.5899 51.831 59.5899 36.7529H45.9405C45.9405 44.2906 39.8287 50.4024 32.291 50.4024V64.0518Z"
      fill="currentColor"
    />
    <path
      d="M32.2911 36.8989C24.7534 36.8989 18.6416 30.7872 18.6416 23.2495H4.99219C4.99219 38.3248 17.213 50.5484 32.2911 50.5484V36.8989Z"
      fill="currentColor"
    />
    <path
      d="M11.0472 18.8836C16.1743 18.8836 20.3307 14.7273 20.3307 9.60014C20.3307 4.47301 16.1743 0.31665 11.0472 0.31665C5.92003 0.31665 1.76367 4.47301 1.76367 9.60014C1.76367 14.7273 5.92003 18.8836 11.0472 18.8836Z"
      fill="currentColor"
    />
    <path
      d="M52.1253 32.3868C57.2524 32.3868 61.4088 28.2304 61.4088 23.1033C61.4088 17.9762 57.2524 13.8198 52.1253 13.8198C46.9982 13.8198 42.8418 17.9762 42.8418 23.1033C42.8418 28.2304 46.9982 32.3868 52.1253 32.3868Z"
      fill="currentColor"
    />
  </svg>
)

const ConnectionIcon = () => (
  <svg width="64" height="65" viewBox="0 0 64 65" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M15.8878 25.5401C21.2328 25.5401 25.5657 21.2072 25.5657 15.8622C25.5657 10.5173 21.2328 6.18433 15.8878 6.18433C10.5429 6.18433 6.20996 10.5173 6.20996 15.8622C6.20996 21.2072 10.5429 25.5401 15.8878 25.5401Z"
      fill="currentColor"
    />
    <path
      d="M48.9933 25.5401C54.3383 25.5401 58.6712 21.2072 58.6712 15.8622C58.6712 10.5173 54.3383 6.18433 48.9933 6.18433C43.6484 6.18433 39.3154 10.5173 39.3154 15.8622C39.3154 21.2072 43.6484 25.5401 48.9933 25.5401Z"
      fill="currentColor"
    />
    <path
      d="M15.8878 57.8006C21.2328 57.8006 25.5657 53.4677 25.5657 48.1227C25.5657 42.7778 21.2328 38.4448 15.8878 38.4448C10.5429 38.4448 6.20996 42.7778 6.20996 48.1227C6.20996 53.4677 10.5429 57.8006 15.8878 57.8006Z"
      fill="currentColor"
    />
    <path
      d="M48.9933 57.8006C54.3383 57.8006 58.6712 53.4677 58.6712 48.1227C58.6712 42.7778 54.3383 38.4448 48.9933 38.4448C43.6484 38.4448 39.3154 42.7778 39.3154 48.1227C39.3154 53.4677 43.6484 57.8006 48.9933 57.8006Z"
      fill="currentColor"
    />
  </svg>
)

const HealthIcon = () => (
  <svg width="64" height="65" viewBox="0 0 64 65" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M59.8438 33.5984C59.8438 48.6737 47.6231 60.8973 32.545 60.8973C17.4669 60.8973 5.24609 48.6765 5.24609 33.5984H59.8438Z"
      fill="currentColor"
    />
    <path
      d="M5.24609 3.85449C20.3214 3.85449 32.545 16.0753 32.545 31.1534C17.4696 31.1534 5.24609 18.9326 5.24609 3.85449Z"
      fill="currentColor"
    />
  </svg>
)

const GrowthIcon = () => (
  <svg width="64" height="65" viewBox="0 0 64 65" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M4.72461 32.2217C19.7999 32.2217 32.0235 44.4425 32.0235 59.5206C16.9481 59.5206 4.72461 47.2998 4.72461 32.2217Z"
      fill="currentColor"
    />
    <path
      d="M59.8711 32.2217C44.7958 32.2217 32.5723 44.4425 32.5723 59.5206C47.6476 59.5206 59.8711 47.2998 59.8711 32.2217Z"
      fill="currentColor"
    />
    <path
      d="M32.1022 4.82202C42.762 15.4818 42.762 32.7663 32.1022 43.4288C21.4425 32.769 21.4425 15.4845 32.1022 4.82202Z"
      fill="currentColor"
    />
  </svg>
)

// Domain background colors
const domainColors = {
  "Growth & Learning": "bg-blue-200",
  "Health & Wellbeing": "bg-teal-200",
  "Human Connection": "bg-purple-200",
  "Service & Contribution": "bg-pink-200",
  "Purpose & Meaning": "bg-orange-200",
  "Spiritual Practice": "bg-amber-200",
}

// Domain text descriptions
const DOMAIN_DESCRIPTIONS = {
  "Spiritual Practice":
    "Low engagement in spiritual or reflective practices may result in reduced inner stability, lower emotional regulation, and a disconnection from deeper meaning or values.",
  "Purpose & Meaning":
    "A low score here can lead to feeling adrift, unmotivated, or chronically stressed, even if other areas of life seem successful. Purpose is a key predictor of longevity and psychological resilience.",
  "Service & Contribution":
    "Low involvement in service often correlates with higher self-focus and can undermine meaning and belonging. It may also reduce resilience during life transitions.",
  "Human Connection":
    "Low engagement in spiritual or reflective practices may result in reduced inner stability, lower emotional regulation, and a disconnection from deeper meaning or values.",
  "Relationships & Community":
    "Low engagement in spiritual or reflective practices may result in reduced inner stability, lower emotional regulation, and a disconnection from deeper meaning or values.",
  "Health & Wellbeing":
    "A low score here can lead to feeling adrift, unmotivated, or chronically stressed, even if other areas of life seem successful. Purpose is a key predictor of longevity and psychological resilience.",
  "Growth & Learning":
    "Low involvement in service often correlates with higher self-focus and can undermine meaning and belonging. It may also reduce resilience during life transitions.",
}

interface DomainCardProps {
  domain: DomainScore
  index: number
}

export default function DomainCard({ domain, index }: DomainCardProps) {
  // Get the domain icon
  const getDomainIcon = () => {
    switch (domain.domain) {
      case "Spiritual Practice":
        return <SpiritualIcon />
      case "Purpose & Meaning":
        return <PurposeIcon />
      case "Service & Contribution":
        return <ServiceIcon />
      case "Human Connection":
      case "Relationships & Community":
        return <ConnectionIcon />
      case "Health & Wellbeing":
        return <HealthIcon />
      case "Growth & Learning":
        return <GrowthIcon />
      default:
        return null
    }
  }

  // Get the domain description
  const getDescription = () => {
    return DOMAIN_DESCRIPTIONS[domain.domain]
  }

  return (
    <motion.div
      className={`rounded-xl p-6 h-full flex flex-col ${domainColors[domain.domain] || "bg-gray-100"}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="text-black opacity-80">{getDomainIcon()}</div>
        <span className="text-2xl font-bold">{domain.score.toFixed(1)}</span>
      </div>

      <h3 className="text-xl font-bold mb-2">{domain.domain}</h3>
      <p className="text-sm flex-grow mb-4">{getDescription()}</p>

      <Link
        href={`/assessment/domains/${domain.domain.toLowerCase().replace(/\s+/g, "-")}`}
        className="flex items-center text-sm font-medium hover:underline"
      >
        See Detail <ChevronRight size={16} className="ml-1" />
      </Link>
    </motion.div>
  )
}
