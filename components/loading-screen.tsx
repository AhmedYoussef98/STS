"use client"

import { useEffect, useState, useRef } from "react"
import { gsap } from "gsap"
import { STSLogo } from "./sts-logo"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const chars = "!<>-_\\/[]{}—=+*^?#█▓▒░"
    let interval: NodeJS.Timeout
    const currentText = "INITIALIZING..."

    if (textRef.current) {
      // Scramble text effect
      let iteration = 0
      interval = setInterval(() => {
        if (textRef.current) {
          textRef.current.innerText = currentText
            .split("")
            .map((letter, index) => {
              if (index < iteration) {
                return currentText[index]
              }
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join("")

          if (iteration >= currentText.length) {
            clearInterval(interval)
          }
          iteration += 1 / 3
        }
      }, 30)
    }

    // Progress bar animation
    gsap.to(progressRef.current, {
      width: "100%",
      duration: 2,
      ease: "power2.inOut",
    })

    // Hide loading screen
    const timer = setTimeout(() => {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut",
        onComplete: () => setIsLoading(false),
      })
    }, 2500)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] bg-obsidian flex flex-col items-center justify-center">
      <div className="relative w-24 h-24 mb-8">
        <STSLogo animated className="w-full h-full" />
      </div>
      <span ref={textRef} className="font-mono text-electric-cyan text-sm tracking-widest mb-8">
        INITIALIZING...
      </span>
      <div className="w-48 h-0.5 bg-shadow rounded-full overflow-hidden">
        <div ref={progressRef} className="h-full w-0 bg-gradient-to-r from-electric-cyan to-neon-lime" />
      </div>
    </div>
  )
}
