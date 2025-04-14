"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"

export function useScrollToHash() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Check if there's a hash in the URL
    if (window.location.hash) {
      const id = window.location.hash.substring(1)
      const element = document.getElementById(id)

      if (element) {
        // Smooth scroll to the element
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }, [pathname])

  const handleScrollToHash = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    // Only handle hash links for the current page
    if (hash.startsWith("#") && (!pathname || pathname === "/")) {
      e.preventDefault()

      // Update URL without full page reload
      window.history.pushState({}, "", hash)

      // Scroll to the element
      const id = hash.substring(1)
      const element = document.getElementById(id)

      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return { handleScrollToHash }
}
