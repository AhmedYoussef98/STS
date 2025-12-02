"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Eye, Zap, Target } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const pillars = [
  {
    icon: Eye,
    title: "STEALTH",
    description: "We integrate seamlessly, work quietly, deliver loudly. Your competition won't see it coming.",
    stat: "100%",
    statLabel: "Client Confidentiality",
  },
  {
    icon: Zap,
    title: "SPEED",
    description: "Ninja-fast turnaround without cutting corners. Time is your most valuable asset.",
    stat: "48h",
    statLabel: "Average Response Time",
  },
  {
    icon: Target,
    title: "PRECISION",
    description: "Surgical solutions for complex problems. Every line of code serves a purpose.",
    stat: "99.9%",
    statLabel: "Uptime Guarantee",
  },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const pillarsRef = useRef<HTMLDivElement[]>([])
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animated connecting line
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.5,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      },
    )

    // Pillars animation
    pillarsRef.current.forEach((pillar, i) => {
      gsap.fromTo(
        pillar,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        },
      )
    })
  }, [])

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !pillarsRef.current.includes(el)) {
      pillarsRef.current.push(el)
    }
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 bg-gradient-to-b from-obsidian to-shadow relative overflow-hidden"
    >
      {/* Radar/grid background effect */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <div className="w-[800px] h-[800px] rounded-full border border-electric-cyan/30" />
        <div className="absolute w-[600px] h-[600px] rounded-full border border-electric-cyan/20" />
        <div className="absolute w-[400px] h-[400px] rounded-full border border-electric-cyan/10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="font-mono text-neon-lime text-sm tracking-widest mb-4 block">// THE STS WAY</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-ghost-white mb-6">
            Three Pillars of <span className="text-electric-cyan">Excellence</span>
          </h2>
          <p className="text-mist-gray max-w-2xl mx-auto">
            Our approach combines stealth operations with lightning execution and surgical precision.
          </p>
        </div>

        {/* Connecting line (desktop only) */}
        <div
          ref={lineRef}
          className="hidden lg:block absolute top-1/2 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-electric-cyan to-transparent origin-left"
          style={{ transform: "scaleX(0)" }}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <div key={pillar.title} ref={addToRefs} className="relative text-center p-8">
              {/* Icon container */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-surface/50 border border-electric-cyan/30 flex items-center justify-center">
                <pillar.icon size={36} className="text-electric-cyan" />
              </div>

              {/* Title */}
              <h3 className="font-display font-bold text-2xl text-ghost-white mb-4 tracking-wider">{pillar.title}</h3>

              {/* Description */}
              <p className="text-mist-gray mb-6 leading-relaxed">{pillar.description}</p>

              {/* Stat */}
              <div className="pt-6 border-t border-border">
                <div className="font-display font-bold text-3xl text-electric-cyan mb-1">{pillar.stat}</div>
                <div className="font-mono text-xs text-mist-gray tracking-wider">{pillar.statLabel}</div>
              </div>

              {/* Connecting dots (desktop) */}
              {index < pillars.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-2 h-2 rounded-full bg-electric-cyan" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
