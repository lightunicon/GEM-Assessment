import Image from "next/image"
import { CircleIcon, TriangleIcon, SquareIcon } from "lucide-react"

export default function CoreConceptSection() {
  return (
    <section id="about" className="relative py-16 md:pt-[80px] min-h-[600px] md:h-[861px]">
      <div className="absolute left-0" style={{ top: "20%", maxWidth: "100%" }}>
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/coloured-bg2-SkXKvnV8SKvlyyiHF1GGyMoWypp4cj.png"
          alt="Colorful background"
          width={817}
          height={1263}
          className="max-w-full md:max-w-none h-auto"
        />
      </div>
      <div className="container mx-auto px-4 py-8 md:py-16 relative">
        <div className="text-center mb-12 relative z-10">
          <h2 className="text-2xl md:text-[40px] font-extrabold mx-auto mb-10 md:mb-20 leading-[120%]">
            The GEM Approach to Inner Growth
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 px-4">
          <div
            className="bg-blue-primary p-6 md:p-8 rounded-lg text-center text-white h-auto md:h-[397px]"
            style={{ borderRadius: "20px" }}
          >
            <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 border-2 border-white rounded-full flex items-center justify-center">
              <CircleIcon className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
            <h3 className="text-2xl md:text-[40px] font-extrabold mx-auto max-w-[360px] leading-[120%]">
              Inherent Goodness
            </h3>
            <p className="text-lg md:text-[28px] font-semibold mx-auto max-w-[388px] leading-[140%] my-4 md:m-[40px]">
              You were created with nobility — your virtues are your true treasures.
            </p>
          </div>
          <div
            className="bg-pink-primary p-6 md:p-8 rounded-lg text-center text-white h-auto md:h-[430px]"
            style={{ borderRadius: "20px" }}
          >
            <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 border-2 border-white flex items-center justify-center">
              <TriangleIcon className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
            <h3 className="text-2xl md:text-[40px] font-extrabold mx-auto max-w-[304px] leading-[120%]">
              Imbalance Signals
            </h3>
            <p className="text-lg md:text-[28px] font-semibold mx-auto max-w-[388px] leading-[140%] my-4 md:m-[40px]">
              Jealousy is just love without balance — too much attachment, not enough peace.
            </p>
          </div>
          <div
            className="bg-teal-primary p-6 md:p-8 rounded-lg text-center text-white h-auto md:h-[397px]"
            style={{ borderRadius: "20px" }}
          >
            <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 border-2 border-white flex items-center justify-center">
              <SquareIcon className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
            <h3 className="text-2xl md:text-[40px] font-extrabold mx-auto max-w-[360px] leading-[120%]">
              Conscious Cultivation
            </h3>
            <p className="text-lg md:text-[28px] font-semibold mx-auto max-w-[388px] leading-[140%] my-4 md:m-[40px]">
              Keep refining your virtues — that's the path to becoming your best self.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
