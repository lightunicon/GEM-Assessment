"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ClipboardListIcon, UserIcon, LightbulbIcon, StarIcon } from "lucide-react"
import { motion } from "framer-motion"

export default function HowItWorksSection() {
  const stepVariants = {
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
    <section id="how-it-works" className="container mx-auto px-4 py-16 md:py-24 relative">
      <motion.div
        className="text-center mb-12 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-primary via-pink-primary to-purple-light bg-clip-text text-transparent">
          Your GEM Journey in 4 Steps
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          A simple process to discover your inner balance and unlock your full potential
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative z-10 mx-auto px-4">
        <motion.div
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stepVariants}
          className="bg-white p-8 rounded-2xl shadow-lg text-center border border-blue-100 hover:shadow-xl transition-all duration-300 hover:border-blue-primary/30"
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-blue-primary/10 rounded-full flex items-center justify-center">
            <ClipboardListIcon className="w-10 h-10 text-blue-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-blue-dark">Answer 25 Questions</h3>
          <p className="text-gray-600">Quick, intuitive quiz about your behaviors and tendencies in daily life.</p>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stepVariants}
          className="bg-white p-8 rounded-2xl shadow-lg text-center border border-pink-100 hover:shadow-xl transition-all duration-300 hover:border-pink-primary/30"
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-pink-primary/10 rounded-full flex items-center justify-center">
            <UserIcon className="w-10 h-10 text-pink-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-blue-dark">Reveal Your Profile</h3>
          <p className="text-gray-600">See which virtues shine naturally—and which need conscious development.</p>
        </motion.div>

        <motion.div
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stepVariants}
          className="bg-white p-8 rounded-2xl shadow-lg text-center border border-purple-100 hover:shadow-xl transition-all duration-300 hover:border-purple-light/30"
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-purple-light/10 rounded-full flex items-center justify-center">
            <LightbulbIcon className="w-10 h-10 text-purple-light" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-blue-dark">Get Personalized Insights</h3>
          <p className="text-gray-600">Practical tips and exercises to balance each quality in your daily life.</p>
        </motion.div>

        <motion.div
          custom={4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stepVariants}
          className="bg-white p-8 rounded-2xl shadow-lg text-center border border-teal-100 hover:shadow-xl transition-all duration-300 hover:border-teal-primary/30"
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-teal-primary/10 rounded-full flex items-center justify-center">
            <StarIcon className="w-10 h-10 text-teal-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-blue-dark">Cultivate & Shine</h3>
          <p className="text-gray-600">Track your growth journey and watch your inner treasures transform your life.</p>
        </motion.div>
      </div>

      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <Link href="/assessment">
          <Button className="bg-gradient-to-r from-blue-primary to-purple-light hover:opacity-90 text-white px-8 py-6 h-auto text-lg font-medium rounded-full shadow-lg shadow-blue-primary/20">
            Start the Assessment Now
          </Button>
        </Link>
      </motion.div>
    </section>
  )
}
