"use client"

import { motion } from "framer-motion"

export default function HowItWorksSection() {
  const domains = [
    "Spiritual Practice",
    "Meaning & Purpose",
    "Service & contribution",
    "Human Connection",
    "Health & Wellbeing",
    "Growth & Learning",
  ]

  const domainColors = [
    "bg-gradient-to-br from-amber-100 to-amber-200 shadow-lg shadow-amber-200/30",
    "bg-gradient-to-br from-orange-100 to-orange-200 shadow-lg shadow-orange-200/30",
    "bg-gradient-to-br from-pink-100 to-pink-200 shadow-lg shadow-pink-200/30",
    "bg-gradient-to-br from-purple-100 to-purple-200 shadow-lg shadow-purple-200/30",
    "bg-gradient-to-br from-teal-100 to-teal-200 shadow-lg shadow-teal-200/30",
    "bg-gradient-to-br from-blue-100 to-blue-200 shadow-lg shadow-blue-200/30",
  ]

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-teal-light/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-primary via-teal-primary to-purple-light bg-clip-text text-transparent">
            How it works
          </h2>
          <p className="text-xl font-medium mb-4">The Core Model:</p>
          <p className="text-xl font-medium">We've identified 6 life domains that hold your daily experiences:</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {domains.map((domain, index) => (
            <motion.div
              key={domain}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              className={`${domainColors[index]} p-12 rounded-lg flex items-center justify-center transition-all duration-300`}
            >
              <h3 className="text-xl md:text-2xl font-bold text-center">{domain}</h3>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center max-w-5xl mx-auto mt-12"
        >
          <p className="text-xl font-medium mb-6">
            In each domain, you express different aspects of your character—sometimes in alignment, sometimes in
            conflict.
          </p>
          <p className="text-xl font-medium">
            Through a carefully designed, adaptive set of questions, GEM surfaces imbalances across 58 interconnected
            virtues, giving you an actionable reflection of your inner coherence.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
