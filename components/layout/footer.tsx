import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FacebookIcon, InstagramIcon, LinkedinIcon, ArrowRightIcon } from "lucide-react"

export default function Footer() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <footer className="bg-blue-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
              alt="GEM - Growth Equilibrium Mapping"
              width={140}
              height={50}
              className="h-10 w-auto mb-4 brightness-200"
              priority
            />
            <p className="text-gray-300 text-sm">
              Discover your inner treasures and achieve balance through the GEM approach.
            </p>
          </div>

          <div className="mt-0 sm:mt-0">
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#about" className="text-gray-300 hover:text-white text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="text-gray-300 hover:text-white text-sm">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#science" className="text-gray-300 hover:text-white text-sm">
                  Science
                </Link>
              </li>
              <li>
                <Link href="#blog" className="text-gray-300 hover:text-white text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-gray-300 hover:text-white text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="mt-0 sm:mt-0">
            <h3 className="font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-300 hover:text-white">
                <FacebookIcon className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white">
                <InstagramIcon className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white">
                <LinkedinIcon className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="mt-0 sm:mt-0">
            <h3 className="font-bold mb-4">Newsletter</h3>
            <p className="text-gray-300 text-sm mb-4">Get insights on virtues & balance</p>
            <form className="flex" onSubmit={handleSubmit}>
              <Input
                type="email"
                placeholder="Your email"
                className="bg-blue-dark/50 border-gray-600 text-white rounded-l-md rounded-r-none focus:ring-blue-primary"
                required
                suppressHydrationWarning
              />
              <Button type="submit" className="bg-blue-primary hover:bg-blue-primary/90 rounded-l-none">
                <ArrowRightIcon className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2025 Growth Equilibrium Mapping. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
