"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function AbstractShapes() {
  return (
    <div
      className="absolute pointer-events-none md:width: 50px hidden md:block"
      style={{ width: "501px", height: "70px", top: "2400px", transform: "rotateY(180deg)" }}
    >
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <Image
          src="/images/abstract-blob"
          alt="Abstract colorful shapes"
          width={501}
          height={977}
          className="w-full h-auto"
          priority
        />
      </motion.div>
    </div>
  )
}
