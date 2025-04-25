"use client"

import { motion } from "framer-motion"

export default function WhyGemIsDifferentSection() {
  const differences = [
    {
      title: "Action Oriented",
      description: "You walk away with insights and strategies you can apply.",
      color: "from-blue-50 to-blue-100",
      textColor: "text-blue-primary",
    },
    {
      title: "Holistic",
      description: "Evaluates your relationships, mindset, and purpose in harmony.",
      color: "from-teal-50 to-teal-100",
      textColor: "text-teal-primary",
    },
    {
      title: "Non-dogmatic",
      description: "Rooted in universal values—not rigid ideologies or trends.",
      color: "from-purple-50 to-purple-100",
      textColor: "text-purple-light",
    },
    {
      title: "Evolving",
      description: "Your inner balance shifts over time. GEM helps track and guide that growth.",
      color: "from-pink-50 to-pink-100",
      textColor: "text-pink-primary",
    },
    {
      title: "Rooted in Strength",
      description:
        "GEM reveals imbalances not by labeling flaws, but by building on your inherent strengths and purity of intent.",
      color: "from-amber-50 to-amber-100",
      textColor: "text-amber-600",
    },
    {
      title: "Designed for Depth",
      description:
        "Goes beyond surface labels to reveal the root causes—virtues that are overused, neglected, or out of sync.",
      color: "from-indigo-50 to-indigo-100",
      textColor: "text-indigo-600",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-purple-light to-pink-primary bg-clip-text text-transparent">
            WHY GEM IS DIFFERENT
          </h2>
          <p className="text-xl font-medium">This isn't another personality test.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {differences.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              className={`bg-gradient-to-br ${item.color} p-8 rounded-lg shadow-lg border border-gray-200/50 transition-all duration-300`}
            >
              <h3 className={`text-xl md:text-2xl font-bold mb-4 text-center ${item.textColor}`}>{item.title}</h3>
              <p className="text-center text-gray-700">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
