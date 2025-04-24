"use client"

import { ShieldIcon, HeartIcon, SparklesIcon, TimerIcon } from "lucide-react"
import { motion } from "framer-motion"

export default function BenefitsSection() {
  const benefitVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.15 * i,
        duration: 0.5,
      },
    }),
  }

  return (
    <section className="p-8 md:p-16 bg-gradient-to-br from-purple-light/5 to-teal-primary/5 relative">
      <motion.div
        className="text-center mb-12 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-primary to-teal-primary bg-clip-text text-transparent">
          What You Gain
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Transform your understanding of yourself and unlock new possibilities in every area of life
        </p>
      </motion.div>

      <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative z-10 mx-auto px-4 md:px-8">
        <motion.div
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={benefitVariants}
          className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-blue-primary"
        >
          <div className="w-16 h-16 mb-6 bg-blue-primary/10 rounded-full flex items-center justify-center">
            <ShieldIcon className="w-8 h-8 text-blue-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-blue-dark">Self-Mastery</h3>
          <p className="text-gray-600">
            Transform perceived 'flaws' into opportunities for growth and personal development.
          </p>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={benefitVariants}
          className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-pink-primary"
        >
          <div className="w-16 h-16 mb-6 bg-pink-primary/10 rounded-full flex items-center justify-center">
            <HeartIcon className="w-8 h-8 text-pink-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-blue-dark">Stronger Relationships</h3>
          <p className="text-gray-600">
            Balance empathy and healthy boundaries for deeper, more meaningful connections.
          </p>
        </motion.div>

        <motion.div
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={benefitVariants}
          className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-purple-light"
        >
          <div className="w-16 h-16 mb-6 bg-purple-light/10 rounded-full flex items-center justify-center">
            <SparklesIcon className="w-8 h-8 text-purple-light" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-blue-dark">Spiritual Growth</h3>
          <p className="text-gray-600">
            Align with your divine potential and inspire positive change in those around you.
          </p>
        </motion.div>

        <motion.div
          custom={4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={benefitVariants}
          className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-teal-primary"
        >
          <div className="w-16 h-16 mb-6 bg-teal-primary/10 rounded-full flex items-center justify-center">
            <TimerIcon className="w-8 h-8 text-teal-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-blue-dark">Lasting Impact</h3>
          <p className="text-gray-600">Live with purpose and intention—making every moment of your journey count.</p>
        </motion.div>
      </div>
    </section>
  )
}
