"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { STSLogo } from "./sts-logo"
import { ParticleField } from "./particle-field"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const chars = "█▓▒░<>/{}[]!@#$%^&*"
    const targetText = "We Build in the Shadows."
    let iteration = 0

    // Wait for loading screen to finish
    const startDelay = 2800

    const scrambleInterval = setTimeout(() => {
      const interval = setInterval(() => {
        if (headlineRef.current) {
          headlineRef.current.innerText = targetText
            .split("")
            .map((letter, index) => {
              if (letter === " ") return " "
              if (index < iteration) {
                return targetText[index]
              }
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join("")

          if (iteration >= targetText.length) {
            clearInterval(interval)
            headlineRef.current.innerText = targetText
          }
          iteration += 0.5
        }
      }, 40)
    }, startDelay)

    // Animate subtext and CTA
    const tl = gsap.timeline({ delay: startDelay / 1000 + 1.5 })
    tl.fromTo(subtextRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
      .fromTo(
        ctaRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
        "-=0.3",
      )
      .fromTo(scrollIndicatorRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")

    // Scroll indicator bounce
    gsap.to(scrollIndicatorRef.current, {
      y: 10,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      delay: startDelay / 1000 + 2.5,
    })

    return () => {
      clearTimeout(scrambleInterval)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay"
      style={{
        background: "linear-gradient(180deg, #0D0D0D 0%, #1A1A2E 100%)",
      }}
    >
      <ParticleField />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-electric-cyan/20 rotate-45 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-neon-lime/20 rotate-12" />
        <div className="absolute top-1/3 right-1/3 w-16 h-16 border border-ember-orange/20 -rotate-12" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="mb-8 flex justify-center">
          <STSLogo animated className="w-32 h-32 md:w-40 md:h-40" />
        </div>

        <h1
          ref={headlineRef}
          className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-ghost-white mb-6 tracking-tight"
        >
          &nbsp;
        </h1>

        <p ref={subtextRef} className="text-xl md:text-2xl text-mist-gray mb-10 opacity-0">
          So Your Business Can <span className="text-electric-cyan text-glow">Shine</span>.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0">
          <a
            href="#contact"
            className="group relative px-8 py-4 bg-electric-cyan text-obsidian font-display font-bold text-lg rounded overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-electric-cyan/30"
          >
            <span className="relative z-10">Initiate Mission</span>
            <div className="absolute inset-0 bg-neon-lime translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          <a
            href="#services"
            className="px-8 py-4 border border-ghost-white/30 text-ghost-white font-display font-medium text-lg rounded hover:border-electric-cyan hover:text-electric-cyan transition-all duration-300"
          >
            Explore Arsenal
          </a>
        </div>
      </div>

      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-mist-gray opacity-0 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <ChevronDown size={24} className="text-electric-cyan" />
      </div>
    </section>
  )
}
