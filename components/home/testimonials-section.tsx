"use client"

import { StarIcon } from "lucide-react"
import { motion } from "framer-motion"

export default function TestimonialsSection() {
  const testimonialVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2 * i,
        duration: 0.6,
      },
    }),
  }

  return (
    <section id="testimonials" className="container mx-auto px-4 py-16 md:py-24 relative">
      <motion.div
        className="text-center mb-12 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-pink-primary to-purple-light bg-clip-text text-transparent">
          Real Stories, Real Transformations
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Hear from people who have discovered their inner balance through the GEM approach
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 max-w-5xl mx-auto">
        <motion.div
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={testimonialVariants}
          className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 relative"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-blue-primary/5 rounded-bl-3xl"></div>
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-blue-primary/20 rounded-full flex items-center justify-center text-blue-primary font-bold text-xl">
              MK
            </div>
            <div className="ml-4">
              <div className="font-bold text-lg text-blue-dark">Maria K.</div>
              <div className="text-sm text-gray-500">GEM Member • 6 months</div>
            </div>
          </div>
          <p className="italic text-gray-700 text-lg mb-6">
            "I went from chronic self-doubt to confident purpose in weeks. The GEM approach helped me see my strengths
            in a whole new light."
          </p>
          <div className="flex mt-4 text-yellow-500">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <StarIcon key={i} className="w-5 h-5 fill-current" />
              ))}
          </div>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={testimonialVariants}
          className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 relative md:mt-8"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-pink-primary/5 rounded-bl-3xl"></div>
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-pink-primary/20 rounded-full flex items-center justify-center text-pink-primary font-bold text-xl">
              DL
            </div>
            <div className="ml-4">
              <div className="font-bold text-lg text-blue-dark">David L.</div>
              <div className="text-sm text-gray-500">GEM Member • 1 year</div>
            </div>
          </div>
          <p className="italic text-gray-700 text-lg mb-6">
            "Understanding my virtue imbalances saved my marriage. I learned how to channel my strengths in ways that
            build connection rather than walls."
          </p>
          <div className="flex mt-4 text-yellow-500">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <StarIcon key={i} className="w-5 h-5 fill-current" />
              ))}
          </div>
        </motion.div>

        <motion.div
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={testimonialVariants}
          className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 relative"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-teal-primary/5 rounded-bl-3xl"></div>
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-teal-primary/20 rounded-full flex items-center justify-center text-teal-primary font-bold text-xl">
              AR
            </div>
            <div className="ml-4">
              <div className="font-bold text-lg text-blue-dark">Aisha R.</div>
              <div className="text-sm text-gray-500">GEM Member • 9 months</div>
            </div>
          </div>
          <p className="italic text-gray-700 text-lg mb-6">
            "I feel more aligned with my faith and my work than ever before. The GEM framework helped me integrate my
            spiritual values into everyday decisions."
          </p>
          <div className="flex mt-4 text-yellow-500">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <StarIcon key={i} className="w-5 h-5 fill-current" />
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
