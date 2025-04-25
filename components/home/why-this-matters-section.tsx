"use client"

import { motion } from "framer-motion"

export default function WhyThisMattersSection() {
  return (
    <section id="why-this-matters" className="py-16 md:py-24 bg-gradient-to-b from-blue-50/30 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-blue-primary to-purple-light bg-clip-text text-transparent"
          >
            Why This matters
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl font-medium mb-8 leading-relaxed"
          >
            Virtues are not fixed traits. They are living forces within us—courage, compassion, patience, resilience—and
            they can rise, fall, or become distorted if not held in balance.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl font-medium leading-relaxed"
          >
            The GEM Assessment doesn't measure who you are.
            <br />
            It shows how you are, and where you are out of sync with yourself.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
