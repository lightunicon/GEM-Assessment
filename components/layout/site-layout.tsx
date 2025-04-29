import type React from "react"
import Footer from "@/components/layout/footer"
import Header from "@/components/layout/header"

interface SiteLayoutProps {
  children: React.ReactNode
}

export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#8fdfda] overflow-hidden">
      <Header />
      <main className="flex-1 pt-[72px] md:pt-[88px]">{children}</main>
      <Footer />
    </div>
  )
}
