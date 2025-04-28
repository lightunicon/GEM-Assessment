"use client"

import Link from "next/link"
import Image from "next/image"
import { useScrollToHash } from "@/hooks/use-scroll-to-hash"
import { FacebookIcon, YoutubeIcon, InstagramIcon, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  const { handleScrollToHash } = useScrollToHash()

  return (
    <footer className="bg-black text-white py-12 md:py-16 relative overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col items-center">
        {/* Logo */}
        <div className="mb-8">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/GEM_Assessment-oy5twDWXB0MXt8MLD0Or68jWEh2VxY.png"
            alt="GEM - Growth Equilibrium Mapping"
            width={200}
            height={70}
            className="h-auto"
            priority
          />
        </div>

        {/* Navigation Links */}
        <div className="flex justify-center gap-8 mb-10">
          <Link
            href="#why-this-matters"
            className="text-white hover:text-white/80 transition-colors flex items-center"
            onClick={(e) => handleScrollToHash(e, "#why-this-matters")}
          >
            <span className="w-1.5 h-1.5 bg-blue-primary rounded-full mr-2"></span>
            Why GEM
          </Link>
          <Link
            href="#why-this-works"
            className="text-white hover:text-white/80 transition-colors flex items-center"
            onClick={(e) => handleScrollToHash(e, "#why-this-works")}
          >
            <span className="w-1.5 h-1.5 bg-pink-primary rounded-full mr-2"></span>
            The Science
          </Link>
          <Link
            href="#what-you-get"
            className="text-white hover:text-white/80 transition-colors flex items-center"
            onClick={(e) => handleScrollToHash(e, "#what-you-get")}
          >
            <span className="w-1.5 h-1.5 bg-teal-primary rounded-full mr-2"></span>
            The Process
          </Link>
        </div>

        {/* Contact and Social */}
        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center mb-6">
            <Mail className="mr-2" size={20} />
            <a href="mailto:hello@mygemtest.com" className="text-white hover:text-white/80 transition-colors">
              hello@mygemtest.com
            </a>
          </div>

          <div className="flex space-x-6">
            <Link href="#" className="text-white hover:text-white/80 transition-colors">
              <FacebookIcon size={24} />
            </Link>
            <Link href="#" className="text-white hover:text-white/80 transition-colors">
              <YoutubeIcon size={24} />
            </Link>
            <Link href="#" className="text-white hover:text-white/80 transition-colors">
              <InstagramIcon size={24} />
            </Link>
            <Link href="#" className="text-white hover:text-white/80 transition-colors">
              <Linkedin size={24} />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-white/80 text-sm">
          <p>© 2025 My GEM Test. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
