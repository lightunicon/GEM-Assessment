"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useScrollToHash } from "@/hooks/use-scroll-to-hash"
import { X, Menu, LogOut } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { motion } from "framer-motion"

export default function Header() {
  const { handleScrollToHash } = useScrollToHash()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isLoading, signOut } = useAuth()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const navItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.05 * i,
        duration: 0.3,
      },
    }),
  }

  return (
    <header
      className={`sticky top-0 backdrop-blur-md py-4 md:py-[24px] px-4 md:px-8 lg:px-[228px] z-50 transition-all duration-300 bg-white ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="mx-auto flex items-center justify-between">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Link href="/" className="flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
              alt="GEM - Growth Equilibrium Mapping"
              width={246}
              height={54}
              className="h-8 md:h-[54px] w-auto"
            />
          </Link>
        </motion.div>

        <nav className="hidden md:flex items-center gap-6 font-bold">
          {[
            { name: "About GEM", href: "#about" },
            { name: "How It Works", href: "#how-it-works" },
            { name: "The Science", href: "#science" },
            { name: "Testimonials", href: "#testimonials" },
            { name: "Blog", href: "#blog" },
          ].map((item, i) => (
            <motion.div key={item.href} custom={i} initial="hidden" animate="visible" variants={navItemVariants}>
              <Link
                href={item.href}
                className="text-black hover:text-purple-dark transition text-sm relative group"
                onClick={(e) => handleScrollToHash(e, item.href)}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-dark transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </motion.div>
          ))}

          <motion.div custom={6} initial="hidden" animate="visible" variants={navItemVariants}>
            {isLoading ? (
              <div className="h-10 w-24 bg-gray-200 animate-pulse rounded"></div>
            ) : user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">
                  {user.user_metadata?.first_name || user.email?.split("@")[0] || "User"}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-1 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
                  onClick={signOut}
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </Button>
              </div>
            ) : (
              <Link href="/signup" className="ml-2">
                <Button className="bg-gradient-to-r from-blue-primary to-purple-light hover:opacity-90 text-white shadow-md shadow-blue-primary/20">
                  Sign Up
                </Button>
              </Link>
            )}
          </motion.div>
        </nav>

        <Button className="md:hidden bg-blue-primary hover:bg-blue-primary/90 text-white" onClick={toggleMenu}>
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          className="md:hidden absolute top-full left-0 right-0 bg-white shadow-md p-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <nav className="flex flex-col space-y-4">
            <Link
              href="#about"
              className="text-black hover:text-purple-dark transition text-sm font-bold"
              onClick={(e) => {
                handleScrollToHash(e, "#about")
                setIsMenuOpen(false)
              }}
            >
              About GEM
            </Link>
            <Link
              href="#how-it-works"
              className="text-black hover:text-purple-dark transition text-sm font-bold"
              onClick={(e) => {
                handleScrollToHash(e, "#how-it-works")
                setIsMenuOpen(false)
              }}
            >
              How It Works
            </Link>
            <Link
              href="#science"
              className="text-black hover:text-purple-dark transition text-sm font-bold"
              onClick={(e) => {
                handleScrollToHash(e, "#science")
                setIsMenuOpen(false)
              }}
            >
              The Science
            </Link>
            <Link
              href="#testimonials"
              className="text-black hover:text-purple-dark transition text-sm font-bold"
              onClick={(e) => {
                handleScrollToHash(e, "#testimonials")
                setIsMenuOpen(false)
              }}
            >
              Testimonials
            </Link>
            <Link
              href="#blog"
              className="text-black hover:text-purple-dark transition text-sm font-bold"
              onClick={(e) => {
                handleScrollToHash(e, "#blog")
                setIsMenuOpen(false)
              }}
            >
              Blog
            </Link>

            {user ? (
              <>
                <div className="py-2 border-t border-gray-100">
                  <span className="text-sm font-medium">
                    Signed in as {user.user_metadata?.first_name || user.email?.split("@")[0] || "User"}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center justify-center gap-1 w-full"
                  onClick={() => {
                    signOut()
                    setIsMenuOpen(false)
                  }}
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </Button>
              </>
            ) : (
              <Link href="/signup" className="inline-block" onClick={() => setIsMenuOpen(false)}>
                <Button type="button" className="bg-blue-primary hover:bg-blue-primary/90 text-white w-full">
                  Sign Up
                </Button>
              </Link>
            )}
          </nav>
        </motion.div>
      )}
    </header>
  )
}
