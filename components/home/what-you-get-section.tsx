"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import AbstractBlob from "@/public/images/abstract-blob.png"

export default function WhatYouGetSection() {
  return (
    <section id="what-you-get" className="py-16 md:py-24 bg-[#8fdfda] overflow-visible relative">
      <div
        className="absolute z-10 hidden md:block"
        style={{ width: "501px", height: "70px", top: "-200px", right: 0, zIndex: 0, pointerEvents: "none" }}
      >
        <Image
          src={AbstractBlob}
          alt="Abstract colorful shapes"
          width={501}
          height={70}
          className="w-full h-auto"
          priority
        />
      </div>
      <div className="container mx-auto px-4 relative">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          {/* Left side - Image */}
          <motion.div
            className="w-full md:w-3/5"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-eUYdhcJnKYaJWD2j356aM5Z56X5IzD.png"
              alt="Diverse group of people holding a circular object"
              width={800}
              height={600}
              className="w-full h-auto"
              priority
            />
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            className="w-full md:w-2/5"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-black">What You Get</h2>
            <p className="text-xl font-medium mb-8">After completing GEM, you'll receive the following:</p>

            <ul>
              {[
                "A dynamic visual report",
                "Breakdowns per life domain",
                "Blind spots identified",
                "Suggested practices & experiments",
                "Insights rooted in your strengths",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <span className="text-2xl font-bold mr-3">•</span>
                  <span className="text-lg text-black">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
