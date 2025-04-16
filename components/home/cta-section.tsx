import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircleIcon } from "lucide-react"

export default function CTASection() {
  return (
    <section className="mx-auto px-4 py-16 bg-gradient-to-r from-blue-primary to-purple-light text-white text-center relative">
      <div className="max-w-3xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Uncover Your Inner Gems?</h2>
        <Link href="/assessment">
          <Button className="bg-white hover:bg-gray-100 text-blue-primary font-medium px-8 py-3 rounded-full text-lg">
            Take the GEM Assessment
          </Button>
        </Link>
        <div className="mt-4 flex justify-center gap-2">
          <CheckCircleIcon className="w-5 h-5" />
          <span className="text-sm">Secure & Confidential</span>
        </div>
      </div>
    </section>
  )
}
