"use client"

import { motion } from "framer-motion"

export default function WhyThisWorksSection() {
  return (
    <section id="why-this-works" className="py-16 md:py-24 bg-gradient-to-b from-teal-light/20 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-teal-primary to-blue-primary bg-clip-text text-transparent">
            Why This Works
          </h2>
          <p className="text-xl font-medium">Rooted in both Scientific & Spiritual Insight</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg shadow-lg border border-blue-200/50"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-6 text-center text-blue-primary">
              Confirmed by Neuroscience
            </h3>
            <ul className="list-disc pl-6 space-y-4 text-gray-700">
              <li>Emotional regulation and meaning-making depend on inter-domain coherence (see Siegel, 2012).</li>
              <li>
                Moral decision-making is linked with specific neural networks responsible for empathy, foresight, and
                reflection.
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            className="bg-gradient-to-br from-pink-50 to-pink-100 p-8 rounded-lg shadow-lg border border-pink-200/50"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-6 text-center text-pink-primary">
              Shown by Positive Psychology
            </h3>
            <ul className="list-disc pl-6 space-y-4 text-gray-700">
              <li>
                Practicing virtues like gratitude, resilience, and purpose has measurable impact on health and
                fulfillment (Seligman, 2004).
              </li>
              <li>Imbalances—not absence—of strengths are often what create dysfunction.</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-lg shadow-lg border border-purple-200/50"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-6 text-center text-purple-light">
              Agreed to by world's Spiritual traditions
            </h3>
            <ul className="list-disc pl-6 space-y-4 text-gray-700">
              <li>The soul thrives in balance: "In all things, balance." — Taoist Principle (Dao De Jing)</li>
              <li>
                Every virtue, taken too far or too little, loses its truth: "Courage without caution becomes
                recklessness; caution without courage becomes cowardice." — Confucian teaching
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
