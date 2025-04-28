"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function WhyThisWorksSection() {
  return (
    <section id="why-this-works" className="py-16 md:py-24 bg-[#8fdfda]">
      <div className="container mx-auto px-4">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {/* Confirmed by Neuroscience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-black">Confirmed by Neuroscience</h3>
            <ul className="list-disc pl-6 space-y-4 text-black">
              <li>Emotional regulation and meaning-making depend on inter-domain coherence (see Siegel, 2012).</li>
              <li>
                Moral decision-making is linked with specific neural networks responsible for empathy, foresight, and
                reflection.
              </li>
            </ul>
          </motion.div>

          {/* Shown by Positive Psychology */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center text-black">
              Shown by Positive Phsychology
            </h3>
            <ul className="list-disc pl-6 space-y-4 text-black">
              <li>
                Practicing virtues like gratitude, resilience, and purpose has measurable impact on health and
                fulfillment (Seligman, 2004).
              </li>
              <li>Imbalances—not absence—of strengths are often what create dysfunction.</li>
            </ul>
          </motion.div>

          {/* Agreed to by world's Spiritual traditions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-black">
              Agreed to by world's Spiritual traditions
            </h3>
            <ul className="list-disc pl-6 space-y-4 text-black">
              <li>The soul thrives in balance: "In all things, balance." — Taoist Principle (Dao De Jing)</li>
              <li>
                Every virtue, taken too far or too little, loses its truth: "Courage without caution becomes
                recklessness; caution without courage becomes cowardice." — Confucian teaching
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="relative max-w-6xl mx-auto h-[200px] md:h-[250px]">
          {/* Left shape */}
          <motion.div
            className="absolute left-0 bottom-0 md:left-10"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-IfCw9QNTwuuyIPNno0gVjVbT2zI99E.png"
              alt="Decorative shape"
              width={300}
              height={150}
              className="w-[200px] md:w-[300px]"
            />
          </motion.div>

          {/* Middle shape */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 bottom-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-jihQuJSMoPwnabaKg9xPuNm375n9WK.png"
              alt="Decorative shape"
              width={300}
              height={150}
              className="w-[200px] md:w-[300px]"
            />
          </motion.div>

          {/* Right shape */}
          <motion.div
            className="absolute right-0 bottom-0 md:right-10"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7vosu4NhGwPkX8eqSjpyBeuyXNsTD0.png"
              alt="Decorative shape"
              width={300}
              height={150}
              className="w-[200px] md:w-[300px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
