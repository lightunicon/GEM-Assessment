import { Button } from "@/components/ui/button"

export default function ScienceSection() {
  return (
    <section id="science" className="mx-auto px-4 py-16 relative">
      <div className="container mx-auto px-4 py-8 md:py-16 relative">
        <div className="text-center mb-12 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Backed by Research</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 px-4">
          <div
            className="bg-gradient-to-r from-blue-400 to-blue-400 p-6 md:p-8 rounded-lg text-center text-white shadow-sm h-auto md:h-[397px]"
            style={{ borderRadius: "20px" }}
          >
            <div className="text-3xl md:text-4xl font-bold text-blue-primary mb-2">82%</div>
            <p className="text-gray-700 text-base md:text-lg">
              of people who map their strengths report improved well-being within 4 weeks [1].
            </p>
          </div>
          <div
            className="bg-gradient-to-r from-pink-400 to-pink-400 p-6 md:p-8 rounded-lg text-center text-white shadow-sm h-auto md:h-[397px]"
            style={{ borderRadius: "20px" }}
          >
            <div className="text-3xl md:text-4xl font-bold text-pink-primary mb-2">15%</div>
            <p className="text-gray-700 text-base md:text-lg">
              increase in neural connectivity shown in neuroplasticity studies when focusing on underused virtues [2].
            </p>
          </div>
          <div
            className="bg-gradient-to-r from-teal-200 to-teal-200 p-6 md:p-8 rounded-lg text-center text-white shadow-sm h-auto md:h-[397px]"
            style={{ borderRadius: "20px" }}
          >
            <div className="text-3xl md:text-4xl font-bold text-teal-primary mb-2">30%</div>
            <p className="text-gray-700 text-base md:text-lg">
              rise in collaboration and trust seen in teams that apply a virtue-balance approach [3].
            </p>
          </div>
        </div>
      </div>
      <div className="text-center mt-10">
        <Button variant="outline" className="border-blue-primary text-blue-primary hover:bg-blue-primary/10">
          Learn More in Our Whitepaper
        </Button>
      </div>
    </section>
  )
}
