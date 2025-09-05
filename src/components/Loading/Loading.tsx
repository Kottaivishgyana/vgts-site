"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

// Global function declaration
declare global {
  interface Window {
    showMainContent: () => void
    initializeLandingComponent?: () => void
    ScrollTrigger?: any
  }
}

interface LoadingProps {
  onComplete?: () => void
}

const Loading: React.FC<LoadingProps> = ({ onComplete }) => {
  const [percentage, setPercentage] = useState(0)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [shouldShowLoading, setShouldShowLoading] = useState(true)

  const containerRef = useRef<HTMLDivElement>(null)
  const progressLineRef = useRef<HTMLDivElement>(null)
  const percentageRef = useRef<HTMLDivElement>(null)
  const checkmarkRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const animatedWordsRef = useRef<HTMLDivElement>(null)

  const words = ["design.", "ai.", "development."]

  useEffect(() => {
    // Detect if this is a page refresh vs navigation
    const navigationEntry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming
    const isPageRefresh = navigationEntry?.type === "reload"
    const hasSeenLoading = sessionStorage.getItem("vgts-loading-seen")

    // Skip loading only if: user has seen it AND this is not a refresh
    if (hasSeenLoading === "true" && !isPageRefresh) {
      setShouldShowLoading(false)
      setIsComplete(true)
      document.body.style.overflow = ""

      // Ensure main content is shown immediately
      setTimeout(() => {
        const mainContent = document.getElementById("main-content")
        if (mainContent) {
          mainContent.style.opacity = "1"
          mainContent.style.pointerEvents = "auto"
          mainContent.style.transition = "opacity 0.4s ease-out"
        }

        // Initialize Landing component if function exists
        if (typeof window !== "undefined" && window.initializeLandingComponent) {
          window.initializeLandingComponent()
        }

        // Refresh ScrollTrigger to ensure proper layout
        if (typeof window !== "undefined" && window.ScrollTrigger) {
          window.ScrollTrigger.refresh()
        }

        // Also try global function as backup
        if (typeof window !== "undefined" && window.showMainContent) {
          window.showMainContent()
        }
      }, 50)

      onComplete?.()
      return
    }

    // Show loading for: first visit OR page refresh
    setShouldShowLoading(true)

    // Disable scroll
    document.body.style.overflow = "hidden"

    // Create smooth percentage animation
    const percentageAnimation = { value: 0 }

    // Create main timeline
    const masterTimeline = gsap.timeline({
      onComplete: () => {
        // Immediate completion without fade out animation
        setIsComplete(true)
        document.body.style.overflow = ""

        // Mark that user has seen loading (for navigation tracking)
        sessionStorage.setItem("vgts-loading-seen", "true")

        // Ensure main content is properly visible
        const mainContent = document.getElementById("main-content")
        if (mainContent) {
          mainContent.style.opacity = "1"
          mainContent.style.pointerEvents = "auto"
          mainContent.style.transition = "opacity 0.4s ease-out"
        }

        // Initialize Landing component and refresh ScrollTrigger
        setTimeout(() => {
          if (typeof window !== "undefined" && window.initializeLandingComponent) {
            window.initializeLandingComponent()
          }

          // Refresh ScrollTrigger to fix layout issues
          if (typeof window !== "undefined" && window.ScrollTrigger) {
            window.ScrollTrigger.refresh()
          }

          if (typeof window !== "undefined" && window.showMainContent) {
            window.showMainContent()
          }
        }, 100)

        onComplete?.()
      },
    })

    // Initial setup - elements visible immediately
    gsap.set([checkmarkRef.current, textRef.current, percentageRef.current], {
      opacity: 1,
      y: 0,
    })

    gsap.set(progressLineRef.current, {
      scaleX: 0,
      transformOrigin: "left center",
    })

    // Setup word animation container - first word visible immediately
    if (animatedWordsRef.current) {
      gsap.set(animatedWordsRef.current.children, {
        y: (index) => (index === 0 ? 0 : 30),
        opacity: (index) => (index === 0 ? 1 : 0),
      })
    }

    // Animation sequence - no entrance animations
    masterTimeline
      // Main loading animation (3 seconds) - starts immediately
      .to(percentageAnimation, {
        value: 100,
        duration: 3,
        ease: "power2.inOut",
        onUpdate: () => {
          const value = Math.round(percentageAnimation.value)
          setPercentage(value)
        },
      })

      // Progress bar animation (synchronized)
      .to(
        progressLineRef.current,
        {
          scaleX: 1,
          duration: 3,
          ease: "power2.inOut",
        },
        "-=3",
      )

    // Word cycling animation (separate timeline)
    let wordInterval: NodeJS.Timeout

    const startWordCycling = () => {
      let index = 0

      wordInterval = setInterval(() => {
        if (animatedWordsRef.current && !isComplete) {
          const currentElement = animatedWordsRef.current.children[index]
          const nextIndex = (index + 1) % words.length
          const nextElement = animatedWordsRef.current.children[nextIndex]

          // Smooth word transition
          const wordTimeline = gsap.timeline()

          wordTimeline
            .to(currentElement, {
              y: -25,
              opacity: 0,
              duration: 0.4,
              ease: "power2.in",
            })
            .fromTo(
              nextElement,
              { y: 25, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.4,
                ease: "power2.out",
              },
              "-=0.1",
            )

          index = nextIndex
          setCurrentWordIndex(index)
        }
      }, 800) // Slower, smoother word cycling
    }

    // Start word cycling immediately
    masterTimeline.call(startWordCycling, [], 0)

    return () => {
      document.body.style.overflow = ""
      masterTimeline.kill()
      if (wordInterval) clearInterval(wordInterval)
    }
  }, [onComplete])

  // Ensure main content is visible when loading is not showing
  useEffect(() => {
    if (!shouldShowLoading || isComplete) {
      // Loading is not showing, ensure main content is visible
      const ensureMainContentVisible = () => {
        const mainContent = document.getElementById("main-content")
        if (mainContent && mainContent.style.opacity === "0") {
          mainContent.style.opacity = "1"
          mainContent.style.pointerEvents = "auto"
          mainContent.style.transition = "opacity 0.4s ease-out"

          // Also initialize Landing component
          if (typeof window !== "undefined" && window.initializeLandingComponent) {
            window.initializeLandingComponent()
          }
        }
      }

      // Try immediately
      ensureMainContentVisible()

      // Also try after a short delay to ensure DOM is ready
      const timeout = setTimeout(ensureMainContentVisible, 50)

      return () => clearTimeout(timeout)
    }
  }, [shouldShowLoading, isComplete])

  // Don't render if shouldn't show loading or is complete
  if (!shouldShowLoading || isComplete) {
    return null
  }

  return (
    <div
      ref={containerRef}
      data-loading-component="true"
      className="fixed inset-0 z-50 bg-dark flex flex-col justify-between"
    >
      {/* Top section with checkmark and text */}
      <div className="flex justify-between items-start p-4 sm:p-6 md:p-12 lg:p-16 relative">
        {/* Checkmark */}
        <div ref={checkmarkRef} className="text-white"></div>

        {/* "We do [animated text]" - Centered on small screens, right-aligned on larger screens */}
        <div ref={textRef} className="text-white absolute top-4 sm:top-6 md:top-12 lg:top-16 left-1/2 md:left-auto md:right-12 lg:right-16 transform -translate-x-1/2 md:transform-none text-center md:text-right">
          <div className="text-xs sm:text-sm md:text-base lg:text-lg font-light flex items-center gap-1 sm:gap-2 justify-center md:justify-end">
            <span className="text-lg sm:text-xl md:text-2xl lg:text-2xl">We do</span>
            <div className="relative h-6 sm:h-8 md:h-10 lg:h-12 overflow-hidden">
              <div ref={animatedWordsRef} className="relative w-28 sm:w-32 md:w-40 lg:w-48 xl:w-56">
                {words.map((word, index) => (
                  <span key={word} className="absolute top-0 left-0 font-light text-lg sm:text-xl md:text-2xl lg:text-4xl whitespace-nowrap">
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section with percentage and progress line */}
      <div className="w-full">
        {/* Large percentage text */}
        <div ref={percentageRef} className="mb-4 sm:mb-6 md:mb-8 px-4 sm:px-6 md:px-12 lg:px-16">
          <div className="text-white text-5xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-light leading-none">{percentage}%</div>
        </div>

        <div className="w-full h-[2px] sm:h-[3px] relative mb-4 sm:mb-6 md:mb-8">
          <div className="absolute top-0 left-0 w-full h-full bg-white/50" />
          <div ref={progressLineRef} className="absolute top-0 left-0 h-full bg-white" style={{ width: "100%" }} />
        </div>
      </div>
    </div>
  )
}

export default Loading
