import { StarIcon } from "lucide-react"

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="container mx-auto px-4 py-16 relative">
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Real Stories, Real Transformations</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 max-w-5xl mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-blue-primary/20 rounded-full flex items-center justify-center text-blue-primary font-bold">
              MK
            </div>
            <div className="ml-4">
              <div className="font-bold">Maria K.</div>
              <div className="text-sm text-gray-500">GEM Member</div>
            </div>
          </div>
          <p className="italic text-gray-700">"I went from chronic self-doubt to confident purpose in weeks."</p>
          <div className="flex mt-4 text-yellow-500">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <StarIcon key={i} className="w-5 h-5 fill-current" />
              ))}
          </div>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-pink-primary/20 rounded-full flex items-center justify-center text-pink-primary font-bold">
              DL
            </div>
            <div className="ml-4">
              <div className="font-bold">David L.</div>
              <div className="text-sm text-gray-500">GEM Member</div>
            </div>
          </div>
          <p className="italic text-gray-700">"Understanding my virtue imbalances saved my marriage."</p>
          <div className="flex mt-4 text-yellow-500">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <StarIcon key={i} className="w-5 h-5 fill-current" />
              ))}
          </div>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-teal-primary/20 rounded-full flex items-center justify-center text-teal-primary font-bold">
              AR
            </div>
            <div className="ml-4">
              <div className="font-bold">Aisha R.</div>
              <div className="text-sm text-gray-500">GEM Member</div>
            </div>
          </div>
          <p className="italic text-gray-700">"I feel more aligned with my faith and my work than ever."</p>
          <div className="flex mt-4 text-yellow-500">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <StarIcon key={i} className="w-5 h-5 fill-current" />
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
