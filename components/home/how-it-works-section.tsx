import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ClipboardListIcon, UserIcon, LightbulbIcon, StarIcon } from "lucide-react"

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="container mx-auto px-4 py-16 relative">
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Your GEM Journey in 4 Steps</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative z-10 mx-auto px-4">
        <div className="bg-white p-6 rounded-lg shadow-sm text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-blue-primary/10 rounded-full flex items-center justify-center">
            <ClipboardListIcon className="w-8 h-8 text-blue-primary" />
          </div>
          <h3 className="text-xl font-bold mb-2">Answer 25 Questions</h3>
          <p className="text-gray-600">Quick, intuitive quiz about your behaviors.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-pink-primary/10 rounded-full flex items-center justify-center">
            <UserIcon className="w-8 h-8 text-pink-primary" />
          </div>
          <h3 className="text-xl font-bold mb-2">Reveal Your Profile</h3>
          <p className="text-gray-600">See which virtues shine—and which need polishing.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-purple-light/10 rounded-full flex items-center justify-center">
            <LightbulbIcon className="w-8 h-8 text-purple-light" />
          </div>
          <h3 className="text-xl font-bold mb-2">Get Personalized Insights</h3>
          <p className="text-gray-600">Practical tips to balance each quality.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-teal-primary/10 rounded-full flex items-center justify-center">
            <StarIcon className="w-8 h-8 text-teal-primary" />
          </div>
          <h3 className="text-xl font-bold mb-2">Cultivate & Shine</h3>
          <p className="text-gray-600">Track your growth and watch your value rise.</p>
        </div>
      </div>

      <div className="text-center mt-10">
        <Link href="/assessment">
          <Button className="bg-blue-primary hover:bg-blue-primary/90 text-white px-6 py-2">
            Start the Assessment Now
          </Button>
        </Link>
      </div>
    </section>
  )
}
