"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import Image from "next/image"

// Add a CSS class to hide the scrollbar while keeping the scrolling functionality
const scrollbarHideStyles = `
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`

export default function HowItWorksSection() {
  const [activeTab, setActiveTab] = useState("Spiritual Practice")
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLDivElement | null)[]>([])

  const domains = [
    {
      name: "Spiritual Practice",
      icon: (
        <svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M32.2008 22.2583C32.2008 27.4404 27.999 31.6423 22.8168 31.6423C17.6347 31.6423 13.4328 27.4404 13.4328 22.2583H4.04883C4.04883 32.6226 12.4506 41.0263 22.8168 41.0263C33.183 41.0263 41.5848 32.6245 41.5848 22.2583H32.2008Z"
            fill="black"
          />
          <path
            d="M29.1984 13.0201C29.1984 16.545 26.3409 19.4025 22.816 19.4025C19.2911 19.4025 16.4336 16.545 16.4336 13.0201C16.4336 9.49514 22.816 3.79346 22.816 3.79346C22.816 3.79346 29.1984 9.49514 29.1984 13.0201Z"
            fill="black"
          />
        </svg>
      ),
      description: "Your connection to something greater than yourself",
      title: "Cultivating Inner Awareness",
      content:
        "Engaging in spiritual practices such as mindfulness, reflection, or sacred rituals enhances self-awareness and emotional balance. These practices assist individuals in navigating life's challenges with greater clarity and resilience.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LJ1ebAtjmzyDLxQuVPkHYHXjUQisDs.png",
    },
    {
      name: "Purpose & Meaning",
      icon: (
        <svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M22.8553 3.57031C12.4697 3.57031 4.04883 11.9893 4.04883 22.3768C4.04883 32.7642 12.4678 41.1832 22.8553 41.1832C33.2427 41.1832 41.6617 32.7642 41.6617 22.3768C41.6617 11.9893 33.2427 3.57031 22.8553 3.57031ZM22.8553 31.78C17.6625 31.78 13.4521 27.5695 13.4521 22.3768C13.4521 17.184 17.6625 12.9735 22.8553 12.9735C28.048 12.9735 32.2585 17.184 32.2585 22.3768C32.2585 27.5695 28.048 31.78 22.8553 31.78Z"
            fill="black"
          />
        </svg>
      ),
      description: "Your sense of direction and significance in life",
      title: "Aligning With Core Values",
      content:
        "Having a clear sense of purpose provides direction and motivation. It involves setting meaningful goals and understanding one's role in the broader context of life, which enhances satisfaction and coherence.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-2QHFHm99K680wHg049pa91r8J5LLXv.png",
    },
    {
      name: "Service & Contribution",
      icon: (
        <svg width="44" height="45" viewBox="0 0 44 45" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M22.1992 44.3178C32.5635 44.3178 40.9672 35.916 40.9672 25.5498H31.5832C31.5832 30.732 27.3814 34.9338 22.1992 34.9338V44.3178Z"
            fill="black"
          />
          <path
            d="M22.1996 25.6506C17.0175 25.6506 12.8156 21.4487 12.8156 16.2666H3.43164C3.43164 26.6309 11.8334 35.0346 22.1996 35.0346V25.6506Z"
            fill="black"
          />
          <path
            d="M7.59529 13.2648C11.1202 13.2648 13.9777 10.4073 13.9777 6.8824C13.9777 3.3575 11.1202 0.5 7.59529 0.5C4.07038 0.5 1.21289 3.3575 1.21289 6.8824C1.21289 10.4073 4.07038 13.2648 7.59529 13.2648Z"
            fill="black"
          />
          <path
            d="M35.8365 22.5485C39.3614 22.5485 42.2189 19.691 42.2189 16.1661C42.2189 12.6412 39.3614 9.78369 35.8365 9.78369C32.3116 9.78369 29.4541 12.6412 29.4541 16.1661C29.4541 19.691 32.3116 22.5485 35.8365 22.5485Z"
            fill="black"
          />
        </svg>
      ),
      description: "How you give back and make a difference",
      title: "Enhancing Fulfillment Through Giving",
      content:
        "Contributing to others' well-being fosters a sense of connection and purpose. Acts of service, whether big or small, can lead to increased happiness and life satisfaction.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nphE61tgdD4RqpbIrhwHEWpXdJzi6U.png",
    },
    {
      name: "Human Connection",
      icon: (
        <svg width="44" height="45" viewBox="0 0 44 45" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10.9231 17.8413C14.5977 17.8413 17.5766 14.8624 17.5766 11.1877C17.5766 7.51307 14.5977 4.53418 10.9231 4.53418C7.24842 4.53418 4.26953 7.51307 4.26953 11.1877C4.26953 14.8624 7.24842 17.8413 10.9231 17.8413Z"
            fill="black"
          />
          <path
            d="M33.6828 17.8413C37.3575 17.8413 40.3364 14.8624 40.3364 11.1877C40.3364 7.51307 37.3575 4.53418 33.6828 4.53418C30.0082 4.53418 27.0293 7.51307 27.0293 11.1877C27.0293 14.8624 30.0082 17.8413 33.6828 17.8413Z"
            fill="black"
          />
          <path
            d="M10.9231 40.02C14.5977 40.02 17.5766 37.0411 17.5766 33.3664C17.5766 29.6918 14.5977 26.7129 10.9231 26.7129C7.24842 26.7129 4.26953 29.6918 4.26953 33.3664C4.26953 37.0411 7.24842 40.02 10.9231 40.02Z"
            fill="black"
          />
          <path
            d="M33.6828 40.02C37.3575 40.02 40.3364 37.0411 40.3364 33.3664C40.3364 29.6918 37.3575 26.7129 33.6828 26.7129C30.0082 26.7129 27.0293 29.6918 27.0293 33.3664C27.0293 37.0411 30.0082 40.02 33.6828 40.02Z"
            fill="black"
          />
        </svg>
      ),
      description: "Your connections with others and sense of belonging",
      title: "Building Supportive Connections",
      content:
        "Strong social relationships are vital for mental and physical health. They provide emotional support, increase feelings of belonging, and can even improve longevity.",
      image: "https://hebbkx1anhila5yf.public.blob.com/HRTdU.png",
    },
    {
      name: "Health & Wellbeing",
      icon: (
        <svg width="44" height="45" viewBox="0 0 44 45" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M41.1424 23.3813C41.1424 33.7456 32.7406 42.1493 22.3744 42.1493C12.0082 42.1493 3.60645 33.7475 3.60645 23.3813H41.1424Z"
            fill="black"
          />
          <path
            d="M3.60645 2.93213C13.9707 2.93213 22.3744 11.3339 22.3744 21.7001C12.0101 21.7001 3.60645 13.2983 3.60645 2.93213Z"
            fill="black"
          />
        </svg>
      ),
      description: "Your physical, mental, and emotional balance",
      title: "Maintaining Physical & Mental Health",
      content:
        "Prioritizing health through regular exercise, proper nutrition, and adequate rest is fundamental. Good health enhances the ability to engage fully in life's activities and pursue personal goals.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hWJ5jqy1OcotCZoSqcWQDTAg2bU6JE.png",
    },
    {
      name: "Growth & Learning",
      icon: (
        <svg width="44" height="45" viewBox="0 0 44 45" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M3.24805 22.4346C13.6123 22.4346 22.016 30.8364 22.016 41.2025C11.6517 41.2025 3.24805 32.8008 3.24805 22.4346Z"
            fill="black"
          />
          <path
            d="M41.1615 22.4346C30.7972 22.4346 22.3936 30.8364 22.3936 41.2025C32.7578 41.2025 41.1615 32.8008 41.1615 22.4346Z"
            fill="black"
          />
          <path
            d="M22.0706 3.59717C29.3992 10.9257 29.3992 22.8088 22.0706 30.1393C14.7421 22.8107 14.7421 10.9276 22.0706 3.59717Z"
            fill="black"
          />
        </svg>
      ),
      description: "Your commitment to development and new experiences",
      title: "Embracing Continuous Development",
      content:
        "Lifelong learning and personal growth are key to adaptability and fulfillment. Engaging in new experiences and acquiring knowledge contribute to a dynamic and enriched life.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Yd9Yd9Yd9Yd9Yd9Yd9Yd9Yd9Yd9Yd.png",
    },
  ]

  // Helper to scroll the active tab into view
  const scrollToActiveTab = (index: number) => {
    if (tabRefs.current[index] && tabListRef.current) {
      const tab = tabRefs.current[index]
      const container = tabListRef.current
      if (tab && container) {
        const tabRect = tab.getBoundingClientRect()
        const containerRect = container.getBoundingClientRect()
        // If tab is out of view on the left
        if (tabRect.left < containerRect.left) {
          container.scrollBy({ left: tabRect.left - containerRect.left - 16, behavior: "smooth" })
        }
        // If tab is out of view on the right
        else if (tabRect.right > containerRect.right) {
          container.scrollBy({ left: tabRect.right - containerRect.right + 16, behavior: "smooth" })
        }
      }
    }
  }

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-[#8fdfda]">
      <style>{scrollbarHideStyles}</style>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto mb-12"
        >
          <p className="text-3xl md:text-5xl font-bold mb-8 text-black">The 6 Core Experiences</p>
        </motion.div>
      </div>
      <div className="container mx-auto px-4 pt-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center border-b border-[#7EB3B1] px-4">
            {/* Left Arrow */}
            <button
              className="mr-2 p-2 rounded-full bg-white shadow disabled:opacity-30"
              onClick={() => {
                const currentIndex = domains.findIndex((d) => d.name === activeTab)
                if (currentIndex > 0) {
                  setActiveTab(domains[currentIndex - 1].name)
                  setTimeout(() => scrollToActiveTab(currentIndex - 1), 0)
                }
              }}
              disabled={domains.findIndex((d) => d.name === activeTab) === 0}
              aria-label="Previous"
            >
              {/* Left chevron SVG */}
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 8L12 16L20 24" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Tabs */}
            <div
              ref={tabListRef}
              className="flex overflow-x-auto no-scrollbar flex-nowrap justify-start md:justify-center w-full"
              style={{ scrollBehavior: "smooth" }}
            >
              {domains.map((domain, idx) => (
                <div
                  key={domain.name}
                  ref={el => { tabRefs.current[idx] = el || null; }}
                  className="text-center px-3 md:px-4 cursor-pointer flex-shrink-0 min-w-[80px]"
                  onClick={() => {
                    setActiveTab(domain.name)
                    setTimeout(() => scrollToActiveTab(idx), 0)
                  }}
                >
                  <div
                    className={cn(
                      "flex justify-center items-center mb-3 transition-colors",
                      activeTab === domain.name ? "text-blue-primary" : "text-gray-700",
                    )}
                  >
                    {domain.icon}
                  </div>
                  <div
                    className={cn(
                      "text-sm whitespace-nowrap",
                      activeTab === domain.name ? "text-black font-bold" : "text-black",
                    )}
                  >
                    {domain.name}
                  </div>
                  {activeTab === domain.name && (
                    <motion.div className="h-1 bg-blue-primary mt-2 rounded-t-full" layoutId="activeTab" />
                  )}
                </div>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              className="ml-2 p-2 rounded-full bg-white shadow disabled:opacity-30"
              onClick={() => {
                const currentIndex = domains.findIndex((d) => d.name === activeTab)
                if (currentIndex < domains.length - 1) {
                  setActiveTab(domains[currentIndex + 1].name)
                  setTimeout(() => scrollToActiveTab(currentIndex + 1), 0)
                }
              }}
              disabled={domains.findIndex((d) => d.name === activeTab) === domains.length - 1}
              aria-label="Next"
            >
              {/* Right chevron SVG */}
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 8L20 16L12 24" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              {activeTab === "Spiritual Practice" ? (
                <motion.div
                  key="spiritual-practice-detail"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                >
                  <div className="order-2 md:order-1">
                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-black">Cultivating Inner Awareness</h3>
                    <p className="text-black text-lg leading-relaxed">
                      Engaging in spiritual practices such as mindfulness, reflection, or sacred rituals enhances
                      self-awareness and emotional balance. These practices assist individuals in navigating life's
                      challenges with greater clarity and resilience.
                    </p>
                  </div>
                  <div className="order-1 md:order-2">
                    <div className="rounded-xl overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LJ1ebAtjmzyDLxQuVPkHYHXjUQisDs.png"
                        alt="Meditation space with cushions, candles and ritual objects"
                        width={600}
                        height={600}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : activeTab === "Purpose & Meaning" ? (
                <motion.div
                  key="purpose-meaning-detail"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                >
                  <div className="order-2 md:order-1">
                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-black">Aligning With Core Values</h3>
                    <p className="text-black text-lg leading-relaxed">
                      Having a clear sense of purpose provides direction and motivation. It involves setting meaningful
                      goals and understanding one's role in the broader context of life, which enhances satisfaction and
                      coherence.
                    </p>
                  </div>
                  <div className="order-1 md:order-2">
                    <div className="rounded-xl overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-2QHFHm99K680wHg049pa91r8J5LLXv.png"
                        alt="Woman with glasses writing in a notebook"
                        width={600}
                        height={600}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : activeTab === "Service & Contribution" ? (
                <motion.div
                  key="service-contribution-detail"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                >
                  <div className="order-2 md:order-1">
                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-black">
                      Enhancing Fulfillment Through Giving
                    </h3>
                    <p className="text-black text-lg leading-relaxed">
                      Contributing to others' well-being fosters a sense of connection and purpose. Acts of service,
                      whether big or small, can lead to increased happiness and life satisfaction.
                    </p>
                  </div>
                  <div className="order-1 md:order-2">
                    <div className="rounded-xl overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nphE61tgdD4RqpbIrhwHEWpXdJzi6U.png"
                        alt="Young man helping elderly man carry water containers across a field"
                        width={600}
                        height={600}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : activeTab === "Human Connection" ? (
                <motion.div
                  key="human-connection-detail"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                >
                  <div className="order-2 md:order-1">
                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-black">Building Supportive Connections</h3>
                    <p className="text-black text-lg leading-relaxed">
                      Strong social relationships are vital for mental and physical health. They provide emotional
                      support, increase feelings of belonging, and can even improve longevity.
                    </p>
                  </div>
                  <div className="order-1 md:order-2">
                    <div className="rounded-xl overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-rvrBUaDO8VS2CprioELeaaXeevgCFD.png"
                        alt="Woman with curly hair in a yellow cardigan reaching out to connect with others in a group setting"
                        width={600}
                        height={600}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : activeTab === "Health & Wellbeing" ? (
                <motion.div
                  key="health-wellbeing-detail"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                >
                  <div className="order-2 md:order-1">
                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-black">
                      Maintaining Physical & Mental Health
                    </h3>
                    <p className="text-black text-lg leading-relaxed">
                      Prioritizing health through regular exercise, proper nutrition, and adequate rest is fundamental.
                      Good health enhances the ability to engage fully in life's activities and pursue personal goals.
                    </p>
                  </div>
                  <div className="order-1 md:order-2">
                    <div className="rounded-xl overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hWJ5jqy1OcotCZoSqcWQDTAg2bU6JE.png"
                        alt="Woman enjoying a healthy colorful meal in a bright kitchen"
                        width={600}
                        height={600}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : activeTab === "Growth & Learning" ? (
                <motion.div
                  key="growth-learning-detail"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                >
                  <div className="order-2 md:order-1">
                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-black">Embracing Continuous Development</h3>
                    <p className="text-black text-lg leading-relaxed">
                      Lifelong learning and personal growth are key to adaptability and fulfillment. Engaging in new
                      experiences and acquiring knowledge contribute to a dynamic and enriched life.
                    </p>
                  </div>
                  <div className="order-1 md:order-2">
                    <div className="rounded-xl overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gr9G2YKEeNHFb85Qp6Cv4ZQLrvMx0Z.png"
                        alt="Young woman and older man playing guitars together in a learning session"
                        width={600}
                        height={600}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="domain-description"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <p className="text-lg text-gray-700">{domains.find((d) => d.name === activeTab)?.description}</p>
                  <p className="text-lg text-gray-700 mt-6">
                    In each domain, you express different aspects of your character—sometimes in alignment, sometimes in
                    conflict.
                  </p>
                  <p className="text-lg text-gray-700 mt-4">
                    Through a carefully designed, adaptive set of questions, GEM surfaces imbalances across 58
                    interconnected virtues, giving you an actionable reflection of your inner coherence.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
