"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function DecorativeBlob() {
  return (
    <div
      className="absolute pointer-events-none md:width: 50px hidden md:block md:left-0"
      style={{ width: "501px", top: "3970px", transform: "rotate(180deg)"}}
    >
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-99kK9RluTlZkdDRyuMI0apAEZUG7Ej.png"
          alt="Abstract colorful shapes in teal, purple, and pink"
          width={501}
          height={70}
          className="w-full h-auto"
          priority
        />
      </motion.div>
    </div>
  )
}
