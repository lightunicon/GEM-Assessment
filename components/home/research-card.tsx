"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function ResearchCard() {
  return (
    <section id="why-this-works" className="py-16 md:py-24 bg-[#8fdfda] overflow-hidden">
      <div className="container mx-auto px-4">
          <div className="ralative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-black">Why This Works</h2>
          <p className="text-xl font-medium">Rooted in both Scientific & Spiritual Insight</p>
        </motion.div>
</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16 relative">
          {/* Decorative elements */}
        


          {/* Confirmed by Neuroscience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white p-6 md:p-8 rounded-2xl shadow-lg relative z-10"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-black text-center">Confirmed by Neuroscience</h3>
                <ul className="list-disc pl-6 space-y-4 text-black">
                  <li>Emotional regulation and meaning-making depend on inter-domain coherence (see Siegel, 2012).</li>
                  <li>
                    Moral decision-making is linked with specific neural networks responsible for empathy, foresight, and
                    reflection.
                  </li>
                </ul>
              </div>
              <div className="pointer-events-none z-0 flex items-center justify-center">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-O1agu8vZwkcCfiNUP5yzFKI8111SY5.png"
                  alt="Pink decorative shape"
                  width={200}
                  height={100}
                  className="w-[200px] md:w-[250px]"
                />
              </div>
            </div>
          </motion.div>

          {/* Shown by Positive Psychology */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-6 md:p-8 rounded-2xl shadow-lg relative z-10"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center text-black">Shown by Positive Psychology</h3>
                <ul className="list-disc pl-6 space-y-4 text-black">
                  <li>
                    Practicing virtues like gratitude, resilience, and purpose has measurable impact on health and
                    fulfillment (Seligman, 2004).
                  </li>
                  <li>Imbalances—not absence—of strengths are often what create dysfunction.</li>
                </ul>
              </div>
              <div className="pointer-events-none z-0 flex items-center justify-center">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Z7eFKMM4fSBvuH2AFknBgF464EoB2p.png"
                  alt="Blue decorative shape"
                  width={200}
                  height={100}
                  className="w-[200px] md:w-[250px]"
                />
              </div>
            </div>
          </motion.div>

          {/* Agreed to by world's Spiritual traditions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white p-6 md:p-8 rounded-2xl shadow-lg relative z-10"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-black text-center w-full">
                  Agreed to by world's Spiritual traditions
                </h3>
                <ul className="list-disc pl-6 space-y-4 text-black">
                  <li>The soul thrives in balance: "In all things, balance." — Taoist Principle (Dao De Jing)</li>
                  <li>
                    Every virtue, taken too far or too little, loses its truth: "Courage without caution becomes
                    recklessness; caution without courage becomes cowardice." — Confucian teaching
                  </li>
                </ul>
              </div>
              <div className="pointer-events-none z-0 flex items-center justify-center">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-eLwYYZe88lFUJHXlzeEGqu8nSauRhz.png"
                  alt="Pink and teal decorative shape"
                  width={200}
                  height={100}
                  className="w-[200px] md:w-[250px]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
