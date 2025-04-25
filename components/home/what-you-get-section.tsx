"use client"

import { motion } from "framer-motion"

export default function WhatYouGetSection() {
  const benefits = [
    {
      text: "A dynamic visual report",
      color: "from-blue-100 to-blue-200",
      textColor: "text-blue-primary",
    },
    {
      text: "Breakdowns per life domain",
      color: "from-teal-100 to-teal-200",
      textColor: "text-teal-primary",
    },
    {
      text: "Blind spots identified",
      color: "from-purple-100 to-purple-200",
      textColor: "text-purple-light",
    },
    {
      text: "Suggested practices & experiments",
      color: "from-pink-100 to-pink-200",
      textColor: "text-pink-primary",
    },
    {
      text: "A custom Growth Map",
      color: "from-amber-100 to-amber-200",
      textColor: "text-amber-600",
    },
    {
      text: "Insights rooted in your strengths",
      color: "from-indigo-100 to-indigo-200",
      textColor: "text-indigo-600",
    },
  ]

  return (
    <section id="what-you-get" className="py-16 md:py-24 bg-gradient-to-b from-blue-50/30 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-primary to-teal-primary bg-clip-text text-transparent">
            What you get
          </h2>
          <p className="text-xl font-medium">After completing GEM, you'll receive the following</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              className={`bg-gradient-to-br ${benefit.color} p-6 rounded-lg flex items-center justify-center aspect-square shadow-md transition-all duration-300`}
            >
              <p className={`text-center font-medium ${benefit.textColor}`}>{benefit.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
