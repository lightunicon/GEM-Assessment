"use client"

import Image from "next/image"
import { CircleIcon, TriangleIcon, SquareIcon } from "lucide-react"
import { motion } from "framer-motion"

export default function CoreConceptSection() {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2 * i,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  }

  return (
    <section id="about" className="relative py-16 md:pt-[80px] min-h-[600px] md:h-[861px] overflow-hidden">
      <div className="absolute left-0" style={{ top: "20%", maxWidth: "100%" }}>
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/coloured-bg2-SkXKvnV8SKvlyyiHF1GGyMoWypp4cj.png"
          alt="Colorful background"
          width={817}
          height={1263}
          className="max-w-full md:max-w-none h-auto"
        />
      </div>

      <div className="container mx-auto px-4 py-8 md:py-16 relative">
        <motion.div
          className="text-center mb-12 relative z-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-[40px] font-extrabold mx-auto mb-10 md:mb-20 leading-[120%] bg-gradient-to-r from-blue-primary via-pink-primary to-teal-primary bg-clip-text text-transparent">
            The GEM Approach to Inner Growth
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 px-4">
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            className="bg-gradient-to-br from-blue-primary to-blue-primary/80 p-6 md:p-8 rounded-2xl text-center text-white h-auto md:h-[397px] shadow-lg shadow-blue-primary/20 transform transition-all duration-300"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-6 border-2 border-white/70 rounded-full flex items-center justify-center backdrop-blur-sm bg-white/10">
              <CircleIcon className="w-10 h-10 md:w-12 md:h-12 text-white" />
            </div>
            <h3 className="text-2xl md:text-[40px] font-extrabold mx-auto max-w-[360px] leading-[120%]">
              Inherent Goodness
            </h3>
            <p className="text-lg md:text-[23px] font-semibold mx-auto max-w-[388px] leading-[140%] my-4 md:m-[40px] text-white/90">
              You were created with nobility — your virtues are your true treasures.
            </p>
          </motion.div>

<div className="pt-[20px]">
          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            className="bg-gradient-to-br from-pink-primary to-pink-primary/80 p-6 md:p-8 rounded-2xl text-center text-white h-auto md:h-[430px] shadow-lg shadow-pink-primary/20 transform transition-all duration-300"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-6 border-2 border-white/70 rounded-full flex items-center justify-center backdrop-blur-sm bg-white/10">
              <TriangleIcon className="w-10 h-10 md:w-12 md:h-12 text-white" />
            </div>
            <h3 className="text-2xl md:text-[40px] font-extrabold mx-auto max-w-[304px] leading-[120%]">
              Imbalance Signals
            </h3>
            <p className="text-lg md:text-[23px] font-semibold mx-auto max-w-[388px] leading-[140%] my-4 md:m-[40px] text-white/90">
              Jealousy is just love without balance — too much attachment, not enough peace.
            </p>
          </motion.div>
</div>
          <motion.div
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            className="bg-gradient-to-br from-teal-primary to-teal-primary/80 p-6 md:p-8 rounded-2xl text-center text-white h-auto md:h-[397px] shadow-lg shadow-teal-primary/20 transform transition-all duration-300"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-6 border-2 border-white/70 rounded-full flex items-center justify-center backdrop-blur-sm bg-white/10">
              <SquareIcon className="w-10 h-10 md:w-12 md:h-12 text-white" />
            </div>
            <h3 className="text-2xl md:text-[40px] font-extrabold mx-auto max-w-[360px] leading-[120%]">
              Conscious Cultivation
            </h3>
            <p className="text-lg md:text-[23px] font-semibold mx-auto max-w-[388px] leading-[140%] my-4 md:m-[40px] text-white/90">
              Keep refining your virtues — that's the path to becoming your best self.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
