"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function ProblemSection() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.5,
      },
    }),
  }

  return (
    <section className="relative py-16 md:pt-[100px] md:pb-24 min-h-[600px] md:h-[861px]">
      <div className="absolute right-0 top-0 h-full w-full md:w-auto">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/coloured-bg1-nfDDXvLlZgnFpDsfuKYHtsZHo7agZE.png"
          alt="Colorful background"
          width={561}
          height={861}
          className="h-full object-cover object-right md:object-center"
          style={{ position: "absolute", right: 0 }}
        />
      </div>

      <div className="container mx-auto relative !p-0 px-4">
        <motion.div
          className="text-center mb-12 relative z-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-[40px] font-extrabold mx-auto mb-10 md:mb-20 max-w-[762px] leading-[120%] bg-gradient-to-r from-blue-dark via-blue-primary to-purple-dark bg-clip-text text-transparent">
            The Problem with Most Personal Growth Tools
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
          <motion.div
            className="bg-white shadow-lg text-center border border-gray-200 rounded-2xl p-6 md:pt-[181px] md:px-[40px] md:pb-[60px] hover:shadow-xl transition-shadow duration-300 hover:border-blue-primary/20"
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="w-16 h-16 mx-auto mb-6 bg-blue-primary/10 rounded-full flex items-center justify-center">
              <span className="text-blue-primary text-2xl font-bold">1</span>
            </div>
            <p className="font-semibold text-xl md:text-[28px] text-blue-dark">
              Most frameworks treat "bad" traits as fixed flaws, not as signs of imbalanced strengths.
            </p>
          </motion.div>

          <motion.div
            className="bg-white shadow-lg text-center border border-gray-200 rounded-2xl p-6 md:pt-[181px] md:px-[40px] md:pb-[60px] hover:shadow-xl transition-shadow duration-300 hover:border-pink-primary/20"
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="w-16 h-16 mx-auto mb-6 bg-pink-primary/10 rounded-full flex items-center justify-center">
              <span className="text-pink-primary text-2xl font-bold">2</span>
            </div>
            <p className="font-semibold text-xl md:text-[28px] text-blue-dark">
              We believe every behaviour is rooted in spiritual virtues —just under- or over-expressed.
            </p>
          </motion.div>

          <motion.div
            className="bg-white shadow-lg text-center border border-gray-200 rounded-2xl p-6 md:pt-[181px] md:px-[40px] md:pb-[60px] hover:shadow-xl transition-shadow duration-300 hover:border-purple-light/20"
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="w-16 h-16 mx-auto mb-6 bg-purple-light/10 rounded-full flex items-center justify-center">
              <span className="text-purple-light text-2xl font-bold">3</span>
            </div>
            <p className="font-semibold text-xl md:text-[28px] text-blue-dark">
              By identifying inner imbalances, you unlock deeper, lasting personal growth.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
