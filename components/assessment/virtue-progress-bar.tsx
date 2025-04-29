"use client"

import { motion } from "framer-motion"

interface VirtueProgressBarProps {
  name: string
  score: number
  maxScore?: number
  delay?: number
  index?: number
}

export default function VirtueProgressBar({
  name,
  score,
  maxScore = 5, // Change from 10 to 5
  delay = 0,
  index = 0,
}: VirtueProgressBarProps) {
  // Calculate percentage for the progress bar width
  const percentage = (score / maxScore) * 100

  // Determine color based on score
  const getColor = () => {
    if (score >= 4.5) return "from-pink-500 to-pink-400" // Adjusted thresholds
    if (score >= 3.5) return "from-pink-500 to-fuchsia-400"
    if (score >= 2.5) return "from-fuchsia-500 to-violet-400"
    if (score >= 1.5) return "from-violet-500 to-purple-400"
    return "from-purple-500 to-indigo-400"
  }

  // Alternate background colors for better visual separation
  const bgColor = index % 2 === 0 ? "bg-blue-50/50" : "bg-white"

  return (
    <motion.div
      className={`flex items-center w-full p-3 rounded-lg mb-2 ${bgColor} hover:bg-blue-50 transition-colors duration-200`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay }}
    >
      <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex-shrink-0 mr-4 flex items-center justify-center">
        <span className="text-xs font-medium text-gray-500">{index + 1}</span>
      </div>
      <div className="flex-grow">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">{name}</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-7 overflow-hidden">
          <motion.div
            className={`h-full rounded-full bg-gradient-to-r ${getColor()} flex items-center justify-end pr-3`}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{
              duration: 1,
              delay: delay,
              ease: "easeOut",
            }}
          >
            <span className="text-white text-sm font-bold">{score.toFixed(1)}</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
