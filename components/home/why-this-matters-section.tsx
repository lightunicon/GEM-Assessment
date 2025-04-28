"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function WhyThisMattersSection() {
  return (
    <section id="why-this-matters" className="py-16 md:py-24 bg-[#8fdfda] overflow-hidden">
      {/* Abstract shapes positioned on the right side */}
      <div className="absolute right-0 h-full w-full md:w-1/2 overflow-hidden pointer-events-none z-10 pt-8">
        <Image
          src="/images/coloured-bg1.png"
          alt="Abstract colorful shapes"
          width={861}
          height={2000}
          className="absolute right-0 h-full object-contain object-right"
        />
      </div>

      <div className="container mx-auto px-4 relative">
        <div>
          {/* First Figma-style card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center gap-8 md:gap-16 mb-20 max-w-6xl mx-auto relative z-10"
          >
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <h3 className="text-3xl md:text-4xl font-bold mb-6 text-black">Balance Is The Foundation Of Health</h3>
              <p className="text-black text-lg leading-relaxed">
                The human body shows a simple truth: survival depends on balance, not just strength. Hormones, organs,
                and chemicals work together to stay in harmony. When cortisol stays high, it triggers chronic stress,
                disease, and depression. When insulin fails, it leads to blood sugar crashes and diabetes. Even the
                heart, lungs, and brain rely on perfect coordination. Without balance, the body breaks down. Health
                isn't just about strong parts—it's about their right relationship. The same holds true for our
                character.
              </p>
            </div>
            <div className="w-full md:w-1/2 order-1 md:order-2 relative z-10">
              <div className="rounded-3xl overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-[1.02]">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-af59T2iV21BWmLyYCYxAHsjEgTaabC.png"
                  alt="Woman with orange turtleneck smiling"
                  width={300}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </motion.div>
        </div>

      <div className="absolute left-0 h-full w-full md:w-1/2 overflow-hidden pointer-events-none z-10 pt-8 z-0">
        <Image
          src="/images/coloured-bg2.png"
          alt="Abstract colorful shapes"
          width={861}
          height={697}
          className="absolute left-0 h-full object-contain object-left"
        />
      </div>
        <div className="py-18 md:py-24">
          {/* Second Figma-style card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-16 max-w-6xl mx-auto relative z-10"
          >
            <div className="w-full md:w-1/2 relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-6 text-black">
                Virtue Networks Shape Every Aspect Of Life
              </h3>
              <p className="text-black text-lg leading-relaxed">
                Just like the body's systems must stay in sync, the virtues within us form an inner network that shapes
                every part of our lives. They express themselves across six major life domains: learning, wellbeing,
                relationships, service, purpose and spirituality. When a few virtues, like patience, courage, or
                integrity, fall out of balance, stress and misalignment appear across these areas. GEM helps surface
                where the imbalance lies and points you toward practical steps to restore coherence, just as healing the
                body starts by restoring what's out of sync.
              </p>
            </div>
            <div className="w-full md:w-1/2">
              <div className="rounded-3xl overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-[1.02]">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HUXys2GFGbNCdZAS7R2AHm8HEjGUqN.png"
                  alt="Man with plaid shirt smiling"
                  width={600}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
