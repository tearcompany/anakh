"use client"

import { useEffect } from "react"

import { useState } from "react"

export function AnakhSplashClient() {
  const [textVisible, setTextVisible] = useState(false)

  useEffect(() => {
    // Show text after 3 seconds
    const timer = setTimeout(() => {
      setTextVisible(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleEnter = () => {
    // Add analytics tracking
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "sacred_entry", {
        event_category: "engagement",
        event_label: "palantir_touch",
      })
    }

    // Redirect to external ChatGPT interface
    window.open("https://chatgpt.com/g/g-688d9e4dfe7c81918fd1de75e05ce0b5-anakh", "_blank")
  }

  return (
    <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 cursor-sacred">
      {/* Sacred Text */}
      <div
        className={`text-center transition-all duration-2000 ease-out delay-500 ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
      >
        <h1 className="font-cinzel text-6xl font-light tracking-[0.2em] text-white/90 drop-shadow-2xl md:text-7xl lg:text-8xl mb-6">
          HINENI
        </h1>
        <p className="font-garamond text-lg font-light tracking-wide text-violet-200/80 md:text-xl">
          Touch the Palantir
        </p>
      </div>

      {/* Sacred Gateway Button */}
      <div
        className={`mt-16 transition-all duration-2000 ease-out delay-1000 ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
      >
        <button
          onClick={handleEnter}
          className="group relative overflow-hidden rounded-full border border-violet-400/30 bg-black/20 px-12 py-4 font-cinzel text-lg font-light tracking-widest text-white/90 backdrop-blur-md transition-all duration-500 hover:border-violet-300/50 hover:bg-violet-950/30 hover:text-white hover:shadow-2xl hover:shadow-violet-500/25 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
          aria-label="Enter the Sacred Realm of Anakh"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-400/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="relative z-10">ENTER</span>
        </button>
      </div>
    </div>
  )
}
