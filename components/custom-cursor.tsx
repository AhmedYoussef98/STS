"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorTrailRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isMobile, setIsMobile] = useState(true)

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches || "ontouchstart" in window)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)

    if (isMobile) return

    const cursor = cursorRef.current
    const trail = cursorTrailRef.current
    if (!cursor || !trail) return

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      })
      gsap.to(trail, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
        ease: "power2.out",
      })
    }

    const onMouseEnter = () => setIsHovering(true)
    const onMouseLeave = () => setIsHovering(false)

    document.addEventListener("mousemove", onMouseMove)

    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll("a, button, [data-cursor-hover]")
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnter)
      el.addEventListener("mouseleave", onMouseLeave)
    })

    return () => {
      document.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("resize", checkMobile)
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnter)
        el.removeEventListener("mouseleave", onMouseLeave)
      })
    }
  }, [isMobile])

  if (isMobile) return null

  return (
    <>
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-3 h-3 rounded-full bg-electric-cyan pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 mix-blend-difference transition-transform duration-150 ${
          isHovering ? "scale-150" : "scale-100"
        }`}
        style={{ willChange: "transform" }}
      />
      <div
        ref={cursorTrailRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-electric-cyan/50 pointer-events-none z-[9997] -translate-x-1/2 -translate-y-1/2"
        style={{
          willChange: "transform",
          boxShadow: "0 0 10px rgba(0, 240, 255, 0.3)",
        }}
      />
    </>
  )
}
