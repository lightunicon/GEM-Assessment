"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useScrollToHash } from "@/hooks/use-scroll-to-hash"
import { X, Menu, LogOut } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function Header() {
  const { handleScrollToHash } = useScrollToHash()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isLoading, signOut } = useAuth()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-sm shadow-sm py-6 md:py-[44px] px-4 md:px-8 lg:px-[228px] z-50">
      <div className="mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
            alt="GEM - Growth Equilibrium Mapping"
            width={246}
            height={54}
            className="h-8 md:h-[54px] w-auto"
          />
        </Link>
        <nav className="hidden md:flex items-center gap-6 font-bold">
          <Link
            href="#about"
            className="text-black hover:text-purple-dark transition text-sm"
            onClick={(e) => handleScrollToHash(e, "#about")}
          >
            About GEM
          </Link>
          <Link
            href="#how-it-works"
            className="text-black hover:text-purple-dark transition text-sm"
            onClick={(e) => handleScrollToHash(e, "#how-it-works")}
          >
            How It Works
          </Link>
          <Link
            href="#science"
            className="text-black hover:text-purple-dark transition text-sm"
            onClick={(e) => handleScrollToHash(e, "#science")}
          >
            The Science
          </Link>
          <Link
            href="#testimonials"
            className="text-black hover:text-purple-dark transition text-sm"
            onClick={(e) => handleScrollToHash(e, "#testimonials")}
          >
            Testimonials
          </Link>
          <Link
            href="#blog"
            className="text-black hover:text-purple-dark transition text-sm"
            onClick={(e) => handleScrollToHash(e, "#blog")}
          >
            Blog
          </Link>

          {isLoading ? (
            <div className="h-10 w-24 bg-gray-200 animate-pulse rounded"></div>
          ) : user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">
                {user.user_metadata?.first_name || user.email?.split("@")[0] || "User"}
              </span>
              <Button variant="outline" size="sm" className="flex items-center gap-1" onClick={signOut}>
                <LogOut size={16} />
                <span>Logout</span>
              </Button>
            </div>
          ) : (
            <Link href="/signup" className="ml-2">
              <Button className="bg-blue-primary hover:bg-blue-primary/90 text-white">Sign Up</Button>
            </Link>
          )}
        </nav>
        <Button className="md:hidden bg-blue-primary hover:bg-blue-primary/90 text-white" onClick={toggleMenu}>
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-md p-4">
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
        </div>
      )}
    </header>
  )
}
