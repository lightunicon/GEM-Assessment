"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import AbstractBlob from "@/public/images/abstract-blob.png"

export default function AbstractShapes() {
  return (
    <div
      className="absolute pointer-events-none hidden md:block md:left-0"
      style={{ width: "501px", height: "170px", top: "2400px", transform: "rotateY(180deg)" }}
    >
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <Image
          src={AbstractBlob}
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
