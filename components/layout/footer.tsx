"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FacebookIcon, InstagramIcon, LinkedinIcon, ArrowRightIcon } from "lucide-react"
import { motion } from "framer-motion"

export default function Footer() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  const footerVariants = {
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
    <footer className="bg-blue-dark text-white py-12 md:py-16 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-10 right-10 w-40 h-40 bg-blue-primary/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 left-10 w-60 h-60 bg-purple-light/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerVariants}
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
              alt="GEM - Growth Equilibrium Mapping"
              width={140}
              height={50}
              className="h-10 w-auto mb-4 brightness-200"
              priority
            />
            <p className="text-gray-300 text-sm leading-relaxed">
              Discover your inner treasures and achieve balance through the GEM approach. Transform your understanding
              of yourself and unlock your full potential.
            </p>
          </motion.div>

          <motion.div
            className="mt-0 sm:mt-0"
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerVariants}
          >
            <h3 className="font-bold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#about"
                  className="text-gray-300 hover:text-white text-sm transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-blue-primary rounded-full mr-2"></span>
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="#how-it-works"
                  className="text-gray-300 hover:text-white text-sm transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-pink-primary rounded-full mr-2"></span>
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="#science"
                  className="text-gray-300 hover:text-white text-sm transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-purple-light rounded-full mr-2"></span>
                  Science
                </Link>
              </li>
              <li>
                <Link
                  href="#blog"
                  className="text-gray-300 hover:text-white text-sm transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-teal-primary rounded-full mr-2"></span>
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-gray-300 hover:text-white text-sm transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-blue-primary rounded-full mr-2"></span>
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="mt-0 sm:mt-0"
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerVariants}
          >
            <h3 className="font-bold mb-4 text-lg">Follow Us</h3>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="text-gray-300 hover:text-white bg-blue-dark/50 p-3 rounded-full hover:bg-blue-primary/20 transition-colors"
              >
                <FacebookIcon className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:text-white bg-blue-dark/50 p-3 rounded-full hover:bg-pink-primary/20 transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="text-gray-300 hover:text-white bg-blue-dark/50 p-3 rounded-full hover:bg-purple-light/20 transition-colors"
              >
                <LinkedinIcon className="w-5 h-5" />
              </Link>
            </div>

            <div className="mt-6">
              <h4 className="font-medium mb-2 text-sm">Contact Us</h4>
              <p className="text-gray-300 text-sm">hello@gemapproach.com</p>
              <p className="text-gray-300 text-sm">+1 (555) 123-4567</p>
            </div>
          </motion.div>

          <motion.div
            className="mt-0 sm:mt-0"
            custom={4}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerVariants}
          >
            <h3 className="font-bold mb-4 text-lg">Newsletter</h3>
            <p className="text-gray-300 text-sm mb-4">Get insights on virtues & balance delivered to your inbox</p>
            <form className="flex" onSubmit={handleSubmit}>
              <Input
                type="email"
                placeholder="Your email"
                className="bg-blue-dark/50 border-gray-600 text-white rounded-l-md rounded-r-none focus:ring-blue-primary"
                required
                suppressHydrationWarning
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-blue-primary to-purple-light hover:opacity-90 rounded-l-none"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </Button>
            </form>
            <p className="text-gray-400 text-xs mt-2">We respect your privacy. Unsubscribe anytime.</p>
          </motion.div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2025 Growth Equilibrium Mapping. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
