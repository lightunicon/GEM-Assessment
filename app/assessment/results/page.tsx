import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

// Sample results data - in a real app, this would come from a database based on the user's answers
const resultsData = [
  { trait: "Forgiveness", score: 10 },
  { trait: "Caring", score: 10 },
  { trait: "Compassion", score: 9.6 },
  { trait: "Detachment", score: 9.6 },
  { trait: "Fair-mindedness", score: 8.3 },
  { trait: "Forgiveness", score: 8.2 },
  { trait: "Humility", score: 8.2 },
  { trait: "Honesty", score: 8.0 },
  { trait: "Intelligence", score: 7.9 },
  { trait: "Joyfulness", score: 7.7 },
  { trait: "Forgiveness", score: 6.2 },
  { trait: "Forgiveness", score: 6.2 },
  { trait: "Forgiveness", score: 5.6 },
  { trait: "Forgiveness", score: 5.6 },
  { trait: "Forgiveness", score: 5.6 },
  { trait: "Forgiveness", score: 5.6 },
  { trait: "Forgiveness", score: 5.6 },
  { trait: "Forgiveness", score: 4.1 },
  { trait: "Forgiveness", score: 4.1 },
  { trait: "Forgiveness", score: 4.1 },
  { trait: "Forgiveness", score: 3.7 },
  { trait: "Forgiveness", score: 3.2 },
  { trait: "Forgiveness", score: 2.1 },
  { trait: "Forgiveness", score: 2.0 },
  { trait: "Forgiveness", score: 1.8 },
]

export default function ResultsPage() {
  // Get max score for scaling the bars
  const maxScore = 10

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="py-4 md:py-6 px-4 md:px-8 border-b">
        <div className="max-w-5xl mx-auto w-full">
          <Link href="/" className="flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
              alt="GEM - Growth Equilibrium Mapping"
              width={140}
              height={50}
              className="h-8 md:h-10 w-auto"
            />
          </Link>
        </div>
      </header>

      <main className="flex-1 py-8 md:py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">David, here are your results</h1>

          <div className="bg-blue-50 rounded-lg p-4 md:p-8">
            {resultsData.map((result, index) => (
              <div key={index} className="flex items-center mb-4">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-300 rounded-full mr-2 md:mr-4 flex-shrink-0"></div>
                <div className="w-20 md:w-32 text-xs md:text-sm font-medium mr-2">{result.trait}</div>
                <div className="flex-1 relative h-6 md:h-8">
                  <div className="absolute inset-0 bg-gray-200 rounded-full"></div>
                  <div
                    className="absolute inset-y-0 left-0 bg-pink-500 rounded-full flex items-center justify-end pr-1 md:pr-2 text-white text-xs md:text-sm font-medium"
                    style={{ width: `${(result.score / maxScore) * 100}%`, minWidth: result.score > 0 ? "24px" : "0" }}
                  >
                    {result.score}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 md:mt-12 flex justify-center">
            <Link href="/">
              <Button className="bg-blue-primary hover:bg-blue-primary/90 text-white px-4 md:px-6 py-2">
                Return to Home
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <footer className="py-4 md:py-6 px-4 md:px-8 border-t">
        <div className="max-w-5xl mx-auto w-full">
          <div className="flex justify-end gap-4 md:gap-6 text-xs md:text-sm text-gray-500">
            <Link href="/terms" className="hover:text-gray-700">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="hover:text-gray-700">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
