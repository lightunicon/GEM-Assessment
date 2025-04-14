"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useScrollToHash } from "@/hooks/use-scroll-to-hash"
import {
  CircleIcon,
  TriangleIcon,
  SquareIcon,
  ClipboardListIcon,
  UserIcon,
  LightbulbIcon,
  StarIcon,
  ShieldIcon,
  HeartIcon,
  SparklesIcon,
  TimerIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  ArrowRightIcon,
  CheckCircleIcon,
} from "lucide-react"

export default function Home() {
  const { handleScrollToHash } = useScrollToHash()

  return (
    <div className="min-h-screen bg-teal-light overflow-hidden">
      <header className="sticky top-0 bg-white/95 backdrop-blur-sm shadow-sm py-[44px] px-[228px] z-50">
        <div className="mx-auto flex  items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
              alt="GEM - Growth Equilibrium Mapping"
              width={246}
              height={54}
              className="h-[54px] w-[246px] w-auto"
            />
          </Link>
          <nav className="hidden md:flex items-center gap-6 font-bold">
            <Link
              href="#about"
              className="text-black hover:text-purple-dark transition text-sm"
              onClick={(e) => handleScrollToHash(e, "#about")}
            >
              About GEM
            </Link>
            <Link
              href="#how-it-works"
              className="text-black hover:text-purple-dark transition text-sm"
              onClick={(e) => handleScrollToHash(e, "#how-it-works")}
            >
              How It Works
            </Link>
            <Link
              href="#science"
              className="text-black hover:text-purple-dark transition text-sm"
              onClick={(e) => handleScrollToHash(e, "#science")}
            >
              The Science
            </Link>
            <Link
              href="#testimonials"
              className="text-black  hover:text-purple-dark transition text-sm"
              onClick={(e) => handleScrollToHash(e, "#testimonials")}
            >
              Testimonials
            </Link>
            <Link
              href="#blog"
              className="text-black  hover:text-purple-dark transition text-sm"
              onClick={(e) => handleScrollToHash(e, "#blog")}
            >
              Blog
            </Link>
            <Link href="/signup">
              <Button className="bg-blue-primary  hover:bg-blue-primary/90 text-white ml-2">Sign Up</Button>
            </Link>
          </nav>
          <Button className="md:hidden  bg-blue-primary hover:bg-blue-primary/90 text-white">Menu</Button>
        </div>
      </header>

      <main className="max-w-[1920px] mx-auto">
        {/* Hero Section */}
        <section className="mx-auto pt-[100px] pb-24 relative">
          <div className="mx-auto text-center max-w-[908px] w-full">
            <h1 className="font-extrabold text-6xl leading-[100%]">
              You Are Born Noble. Discover Your Treasures Within
            </h1>
            <p className="font-semibold text-2xl mb-8 mx-auto pt-[25.57px]">
              Negative behaviours are signs of imbalanced spiritual qualities. Take the GEM Assessment to reveal your
              virtues.
            </p>
            <div className="relative pt-[15.57px]">
              <Link href="/assessment">
                <div className="absolute top-0 bg-white text-black font-medium px-6 py-2 z-10 left-1/2 transform -translate-x-1/2 mt-4"
                  style={{
                    width: "352px",
                    height: "84px",
                    opacity: "0.2",
                    borderRadius: "444px",

                  }}>
                </div>
                <Button className="absolute top-0 bg-white hover:bg-gray-100 text-black font-medium px-6 py-2 rounded-full z-10 left-1/2 transform -translate-x-1/2 mt-4"
                  style={{
                    width: "319px",
                    height: "54px",
                    borderRadius: "222px",
                    top: "15px",
                    paddingTop: "4px",
                    paddingRight: "40px",
                    paddingBottom: "4px",
                    paddingLeft: "40px",

                  }}>
                  <p style={{ width: "239px", height: "25px", fontWeight: "600", fontSize: "18px", lineHeight: "140%", letterSpacing: "0%", textAlign: "center", verticalAlign: "middle" }}>Start Your Free Assessment</p>
                </Button>
              </Link>
              <div className="relative pt-[15px]">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/people-coloured-wall-wrfeOj1pYNCNOIRTB6nFeYYfcGtPg1.png"
                  alt="People with colorful background"
                  width={821.66}
                  height={778.91}
                  className="mx-auto left-[511.57px]"
                />
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/blue-dots-pEJI44GCu8RYBLePOc7OfLqP4ISbqE.png"
                  alt="Blue dots shape"
                  width={315.35}
                  height={153.52}
                  className="absolute -bottom-14 z-10 rotate-[-9.08] right-[274.34px]"
                />
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pink-shape-dMx1cws58AXLqxiQpxkjrfbLCCXXR6.png"
                  alt="Pink shape"
                  width={346.25}
                  height={138.11}
                  className="absolute -bottom-20 right-5 z-10 rotate-[-167.67]"
                />
              </div>
            </div>
          </div>
        </section >

        {/* Problem Section */}
        <section className="relative pt-[100px] pb-24 h-full h-[861px]" >
          <div className="absolute right-0 top-15">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/coloured-bg1-nfDDXvLlZgnFpDsfuKYHtsZHo7agZE.png"
              alt="Colorful background"
              width={561}
              height={861}
              className="h-full object-cover"
            />
          </div>

          <div className="container mx-auto relative !p-0">
            <div className="text-center mb-12 relative z-10">
              <h2 className="text-[40px] font-extrabold mx-auto mb-20 max-w-[762px] leading-[120%]">
                The Problem with Most Personal Growth Tools
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-5 relative z-10 max-w-[1900px]">
              <div className="bg-white shadow-sm text-center max-w-[468px] max-h-[397px] border-gray-200 rounded-2xl  pt-[181px] pl-[40px] pr-[40px] pb-[60px]">
                <p className="font-semibold text-[28px]">
                  Most frameworks treat "bad" traits as fixed flaws, not as signs of imbalanced strengths.
                </p>
              </div>
              <div className="bg-white shadow-sm text-center max-w-[468px] max-h-[397px] border-gray-200 rounded-2xl  pt-[181px] pl-[40px] pr-[40px] pb-[60px]">
                <p className="font-semibold text-[28px]">
                  We believe every behaviour is rooted in spiritual virtues —just under- or over-expressed.
                </p>
              </div>
              <div className="bg-white shadow-sm text-center max-w-[468px] max-h-[397px] border-gray-200 rounded-2xl  pt-[181px] pl-[40px] pr-[40px] pb-[60px]">
                <p className="font-semibold text-[28px]">By identifying inner imbalances, you unlock deeper, lasting personal growth.</p>
              </div>
            </div>
          </div>
        </section >

        {/* Core Concept Section */}
        < section id="about" className="relative h-full h-[861px] pt-[80px]" >
          <div className="absolute left-0" style={{ top: 350 }}>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/coloured-bg2-SkXKvnV8SKvlyyiHF1GGyMoWypp4cj.png"
              alt="Colorful background"
              width={817.35}
              height={1263}
            />
          </div>
          <div className="container mx-auto px-4 py-16 relative">
            <div className="text-center mb-12 relative z-10">
              <h2 className="text-[40px] font-extrabold mx-auto mb-20 max-w-[762px] leading-[120%] h-[48px]">The GEM Approach to Inner Growth</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 relative z-10 px-4">
              <div className="bg-blue-primary p-8 rounded-lg text-center text-white" style={{ height: "397px", borderRadius: "20px" }}>
                <div className="w-16 h-16 mx-auto mb-4 border-2 border-white rounded-full flex items-center justify-center">
                  <CircleIcon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-[40px] font-extrabold mx-auto max-w-[360px] max-h-[96px] leading-[120%]">Inherent Goodness</h3>
                <p className="text-[28px] font-semibold mx-auto max-w-[388px] leading-[140%] m-[40px]">You were created with nobility — your virtues are your true treasures.</p>
              </div>
              <div className="bg-pink-primary p-8 rounded-lg text-center text-white" style={{ height: "430px", borderRadius: "20px" }}>
                <div className="w-16 h-16 mx-auto mb-4 border-2 border-white flex items-center justify-center">
                  <TriangleIcon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-[40px] font-extrabold mx-auto max-w-[304px] max-h-[96px] leading-[120%]">Imbalance Signals</h3>
                <p className="text-[28px] font-semibold mx-auto max-w-[388px] leading-[140%] m-[40px]">Jealousy is just love without balance — too much attachment, not enough peace.</p>
              </div>
              <div className="bg-teal-primary p-8 rounded-lg text-center text-white" style={{ height: "397px", borderRadius: "20px" }}>
                <div className="w-16 h-16 mx-auto mb-4 border-2 border-white flex items-center justify-center">
                  <SquareIcon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-[40px] font-extrabold mx-auto max-w-[360px] max-h-[96px] leading-[120%]">Conscious Cultivation</h3>
                <p className="text-[28px] font-semibold mx-auto max-w-[388px] leading-[140%] m-[40px]">Keep refining your virtues — that's the path to becoming your best self.</p>
              </div>
            </div>
          </div>
        </section >

        {/* Science & Stats Section */}
        <section id="science" className="mx-auto px-4 py-16 relative">
          <div className="container mx-auto px-4 py-16 relative">
            <div className="text-center mb-12 relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Backed by Research</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 relative z-10 px-4">
              <div className="bg-gradient-to-r from-blue-400 to-blue-400 p-8 rounded-lg text-center text-white shadow-sm" style={{ height: "397px", borderRadius: "20px" }}>
                <div className="text-4xl font-bold text-blue-primary mb-2">82%</div>
                <p className="text-gray-700 text-lg">
                  of people who map their strengths report improved well-being within 4 weeks [1].
                </p>
              </div>
              <div className="bg-gradient-to-r from-pink-400 to-pink-400 p-8 rounded-lg text-center text-white shadow-sm" style={{ height: "397px", borderRadius: "20px" }}>
                <div className="text-4xl font-bold text-pink-primary mb-2">15%</div>
                <p className="text-gray-700 text-lg">
                  increase in neural connectivity shown in neuroplasticity studies when focusing on underused virtues [2].
                </p>
              </div>
              <div className="bg-gradient-to-r from-teal-200 to-teal-200 p-8 rounded-lg text-center text-white shadow-sm" style={{ height: "397px", borderRadius: "20px" }}>
                <div className="text-4xl font-bold text-teal-primary mb-2">30%</div>
                <p className="text-gray-700 text-lg">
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
        </section >

        {/* How It Works Section */}
        < section id="how-it-works" className="container mx-auto px-4 py-16 relative" >
          <div className="text-center mb-12 relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Your GEM Journey in 4 Steps</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6 relative z-10 mx-auto px-4">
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
        </section >

        {/* Benefits & Outcomes Section */}
        < section className="p-16 bg-gradient-to-br from-purple-light/5 to-teal-primary/5 relative" >
          <div className="text-center mb-12 relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What You Gain</h2>
          </div>

          <div className="container grid md:grid-cols-4 gap-6 relative z-10 mx-auto px-8">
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
        </section >

        {/* Testimonials Section */}
        < section id="testimonials" className="container mx-auto px-4 py-16 relative" >
          <div className="text-center mb-12 relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Real Stories, Real Transformations</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative z-10 max-w-5xl mx-auto">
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
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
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
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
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
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
                <StarIcon className="w-5 h-5 fill-current" />
              </div>
            </div>
          </div>
        </section >

        {/* Final CTA Section */}
        < section className="mx-auto px-4 py-16 bg-gradient-to-r from-blue-primary to-purple-light text-white text-center relative" >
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
        </section >
      </main >

      <footer className="bg-blue-dark text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-xftIcMySgRBtiVM8WAeEcaNrlNg0pe.png"
                alt="GEM - Growth Equilibrium Mapping"
                width={140}
                height={50}
                className="h-10 w-auto mb-4 brightness-200"
              />
              <p className="text-gray-300 text-sm">
                Discover your inner treasures and achieve balance through the GEM approach.
              </p>
            </div>

            <div>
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

            <div>
              <h3 className="font-bold mt-6 mb-4">Follow Us</h3>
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

            <div>
              <h3 className="font-bold mb-4">Newsletter</h3>
              <p className="text-gray-300 text-sm mb-4">Get insights on virtues & balance</p>
              <div className="flex">
                <Input
                  type="email"
                  placeholder="Your email"
                  className="bg-blue-dark/50 border-gray-600 text-white rounded-l-md rounded-r-none focus:ring-blue-primary"
                />
                <Button className="bg-blue-primary hover:bg-blue-primary/90 rounded-l-none">
                  <ArrowRightIcon className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2025 Growth Equilibrium Mapping. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div >
  )
}
