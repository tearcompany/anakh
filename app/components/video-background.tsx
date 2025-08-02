"use client"

import { useEffect, useRef } from "react"

export function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Ensure video plays when component mounts
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.error("Video autoplay failed:", error)
      })
    }

    // Function to maintain 3:2 aspect ratio while covering container
    const maintainAspectRatio = () => {
      if (!videoRef.current || !containerRef.current) return

      const container = containerRef.current
      const video = videoRef.current

      // Get container dimensions
      const containerWidth = container.clientWidth
      const containerHeight = container.clientHeight
      const containerRatio = containerWidth / containerHeight

      // Target aspect ratio (3:2 = 1.5)
      const targetRatio = 3 / 2

      // Calculate video dimensions to maintain 3:2 while covering container
      let videoWidth = containerWidth
      let videoHeight = containerHeight

      if (containerRatio > targetRatio) {
        // Container is wider than 3:2
        videoWidth = containerHeight * targetRatio
        videoHeight = containerHeight
      } else {
        // Container is taller than 3:2
        videoWidth = containerWidth
        videoHeight = containerWidth / targetRatio
      }

      // Apply calculated dimensions
      video.style.width = `${videoWidth}px`
      video.style.height = `${videoHeight}px`

      // Center the video
      video.style.left = `${(containerWidth - videoWidth) / 2}px`
      video.style.top = `${(containerHeight - videoHeight) / 2}px`
    }

    // Initial setup
    maintainAspectRatio()

    // Update on window resize
    window.addEventListener('resize', maintainAspectRatio)

    // Cleanup
    return () => {
      window.removeEventListener('resize', maintainAspectRatio)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden bg-black"
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute object-cover"
        preload="auto"
        poster="/anakh-seal.png"
      >
        <source src="/Anakh.mp4" type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950 via-black to-violet-950" />
      </video>
    </div>
  )
}
