"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { cn } from "@/lib/utils"

interface STSLogoProps {
  animated?: boolean
  className?: string
  glowPulse?: boolean
}

export function STSLogo({ animated = false, className, glowPulse = true }: STSLogoProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathsRef = useRef<SVGPathElement[]>([])

  useEffect(() => {
    if (animated && pathsRef.current.length > 0) {
      // Draw SVG paths animation
      pathsRef.current.forEach((path, i) => {
        const length = path.getTotalLength()
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        })
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.5,
          delay: i * 0.2,
          ease: "power2.inOut",
        })
      })
    }

    if (glowPulse && svgRef.current) {
      // Subtle glow pulse idle state
      gsap.to(svgRef.current, {
        filter: "drop-shadow(0 0 8px rgba(0, 240, 255, 0.6))",
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      })
    }
  }, [animated, glowPulse])

  const addToRefs = (el: SVGPathElement | null) => {
    if (el && !pathsRef.current.includes(el)) {
      pathsRef.current.push(el)
    }
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 100 100"
      className={cn("text-electric-cyan", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Shuriken/Ninja star shape that forms STS */}
      <path
        ref={addToRefs}
        d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-transparent"
      />
      {/* Inner diamond */}
      <path
        ref={addToRefs}
        d="M50 25 L65 50 L50 75 L35 50 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-transparent"
      />
      {/* Center S */}
      <path
        ref={addToRefs}
        d="M45 42 C45 42 55 42 55 47 C55 52 45 52 45 57 C45 62 55 62 55 57"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="fill-transparent"
      />
    </svg>
  )
}
