"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function ScienceSection() {
  const statVariants = {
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
    <section id="science" className="mx-auto px-4 py-16 md:py-24 relative bg-gradient-to-br from-white to-blue-50/30">
      <div className="container mx-auto px-4 py-8 md:py-16 relative">
        <motion.div
          className="text-center mb-12 relative z-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-primary to-purple-light bg-clip-text text-transparent">
            Backed by Research
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our approach is grounded in scientific studies on positive psychology, neuroplasticity, and character
            development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 px-4">
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={statVariants}
            className="bg-white p-8 md:p-10 rounded-2xl text-center shadow-lg border border-blue-100 h-auto md:h-[320px] flex flex-col items-center justify-center hover:shadow-xl transition-shadow duration-300"
          >
            <div className="text-5xl md:text-6xl font-bold text-blue-primary mb-4">82%</div>
            <div className="w-16 h-1 bg-blue-primary/20 rounded-full mb-4"></div>
            <p className="text-gray-700 text-lg md:text-xl">
              of people who map their strengths report improved well-being within 4 weeks [1].
            </p>
          </motion.div>

          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={statVariants}
            className="bg-white p-8 md:p-10 rounded-2xl text-center shadow-lg border border-pink-100 h-auto md:h-[320px] flex flex-col items-center justify-center hover:shadow-xl transition-shadow duration-300"
          >
            <div className="text-5xl md:text-6xl font-bold text-pink-primary mb-4">15%</div>
            <div className="w-16 h-1 bg-pink-primary/20 rounded-full mb-4"></div>
            <p className="text-gray-700 text-lg md:text-xl">
              increase in neural connectivity shown in neuroplasticity studies when focusing on underused virtues [2].
            </p>
          </motion.div>

          <motion.div
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={statVariants}
            className="bg-white p-8 md:p-10 rounded-2xl text-center shadow-lg border border-teal-100 h-auto md:h-[320px] flex flex-col items-center justify-center hover:shadow-xl transition-shadow duration-300"
          >
            <div className="text-5xl md:text-6xl font-bold text-teal-primary mb-4">30%</div>
            <div className="w-16 h-1 bg-teal-primary/20 rounded-full mb-4"></div>
            <p className="text-gray-700 text-lg md:text-xl">
              rise in collaboration and trust seen in teams that apply a virtue-balance approach [3].
            </p>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="text-center mt-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <Button
          variant="outline"
          className="border-blue-primary text-blue-primary hover:bg-blue-primary/10 font-medium px-6 py-2 h-auto"
        >
          Learn More in Our Whitepaper
        </Button>
      </motion.div>
    </section>
  )
}
