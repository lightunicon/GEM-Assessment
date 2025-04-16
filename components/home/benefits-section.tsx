import { ShieldIcon, HeartIcon, SparklesIcon, TimerIcon } from "lucide-react"

export default function BenefitsSection() {
  return (
    <section className="p-8 md:p-16 bg-gradient-to-br from-purple-light/5 to-teal-primary/5 relative">
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">What You Gain</h2>
      </div>

      <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative z-10 mx-auto px-4 md:px-8">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="w-12 h-12 mb-4 bg-blue-primary/10 rounded-full flex items-center justify-center">
            <ShieldIcon className="w-6 h-6 text-blue-primary" />
          </div>
          <h3 className="text-xl font-bold mb-2">Self-Mastery</h3>
          <p className="text-gray-600">Transform 'flaws' into growth opportunities.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="w-12 h-12 mb-4 bg-pink-primary/10 rounded-full flex items-center justify-center">
            <HeartIcon className="w-6 h-6 text-pink-primary" />
          </div>
          <h3 className="text-xl font-bold mb-2">Stronger Relationships</h3>
          <p className="text-gray-600">Balance empathy and boundaries for deeper connections.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="w-12 h-12 mb-4 bg-purple-light/10 rounded-full flex items-center justify-center">
            <SparklesIcon className="w-6 h-6 text-purple-light" />
          </div>
          <h3 className="text-xl font-bold mb-2">Spiritual Growth</h3>
          <p className="text-gray-600">Align with your divine potential and inspire others.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="w-12 h-12 mb-4 bg-teal-primary/10 rounded-full flex items-center justify-center">
            <TimerIcon className="w-6 h-6 text-teal-primary" />
          </div>
          <h3 className="text-xl font-bold mb-2">Lasting Impact</h3>
          <p className="text-gray-600">Live once—make every moment count.</p>
        </div>
      </div>
    </section>
  )
}
