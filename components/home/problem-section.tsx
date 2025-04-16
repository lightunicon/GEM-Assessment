import Image from "next/image"

export default function ProblemSection() {
  return (
    <section className="relative py-16 md:pt-[100px] md:pb-24 min-h-[600px] md:h-[861px]">
      <div className="absolute right-0 top-0 h-full w-full md:w-auto">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/coloured-bg1-nfDDXvLlZgnFpDsfuKYHtsZHo7agZE.png"
          alt="Colorful background"
          width={561}
          height={861}
          className="h-full object-cover object-right md:object-center"
          style={{ position: "absolute", right: 0 }}
        />
      </div>

      <div className="container mx-auto relative !p-0 px-4">
        <div className="text-center mb-12 relative z-10">
          <h2 className="text-2xl md:text-[40px] font-extrabold mx-auto mb-10 md:mb-20 max-w-[762px] leading-[120%]">
            The Problem with Most Personal Growth Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
          <div className="bg-white shadow-sm text-center border border-gray-200 rounded-2xl p-6 md:pt-[181px] md:px-[40px] md:pb-[60px]">
            <p className="font-semibold text-xl md:text-[28px]">
              Most frameworks treat "bad" traits as fixed flaws, not as signs of imbalanced strengths.
            </p>
          </div>
          <div className="bg-white shadow-sm text-center border border-gray-200 rounded-2xl p-6 md:pt-[181px] md:px-[40px] md:pb-[60px]">
            <p className="font-semibold text-xl md:text-[28px]">
              We believe every behaviour is rooted in spiritual virtues —just under- or over-expressed.
            </p>
          </div>
          <div className="bg-white shadow-sm text-center border border-gray-200 rounded-2xl p-6 md:pt-[181px] md:px-[40px] md:pb-[60px]">
            <p className="font-semibold text-xl md:text-[28px]">
              By identifying inner imbalances, you unlock deeper, lasting personal growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
