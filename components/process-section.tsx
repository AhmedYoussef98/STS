"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Search, Lightbulb, Hammer, Rocket } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: "01",
    title: "INFILTRATE",
    subtitle: "Discovery Phase",
    description: "We analyze your business needs, market position, and technical requirements with surgical precision.",
    icon: Search,
  },
  {
    number: "02",
    title: "STRATEGIZE",
    subtitle: "Planning Phase",
    description: "We design the perfect solution architecture, mapping every detail before the first line of code.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "EXECUTE",
    subtitle: "Development Phase",
    description: "We build with precision, using agile methodologies and continuous integration for flawless delivery.",
    icon: Hammer,
  },
  {
    number: "04",
    title: "EXFILTRATE",
    subtitle: "Launch & Support",
    description: "We deploy your solution and provide ongoing support to ensure mission success.",
    icon: Rocket,
  },
]

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const stepsRef = useRef<HTMLDivElement[]>([])
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animated timeline line
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 40%",
          scrub: 1,
        },
      },
    )

    // Steps reveal animation
    stepsRef.current.forEach((step, i) => {
      gsap.fromTo(
        step,
        { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
          },
        },
      )
    })
  }, [])

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !stepsRef.current.includes(el)) {
      stepsRef.current.push(el)
    }
  }

  return (
    <section id="process" ref={sectionRef} className="py-24 md:py-32 bg-shadow relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-mono text-ember-orange text-sm tracking-widest mb-4 block">// MISSION PROTOCOL</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-ghost-white">
            How We <span className="text-electric-cyan">Operate</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div
            ref={lineRef}
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-electric-cyan via-neon-lime to-ember-orange origin-top hidden md:block"
            style={{ transform: "translateX(-50%) scaleY(0)" }}
          />

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => (
              <div
                key={step.number}
                ref={addToRefs}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className="bg-surface/30 backdrop-blur-sm border border-border rounded-lg p-8 hover:border-electric-cyan/30 transition-colors duration-300">
                    <span className="font-mono text-electric-cyan text-sm tracking-widest">{step.subtitle}</span>
                    <h3 className="font-display font-bold text-2xl text-ghost-white mt-2 mb-4">{step.title}</h3>
                    <p className="text-mist-gray leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Center icon/number */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-obsidian border-2 border-electric-cyan flex items-center justify-center shadow-lg shadow-electric-cyan/20">
                    <step.icon size={28} className="text-electric-cyan" />
                  </div>
                  <span className="font-mono text-electric-cyan text-lg font-bold mt-2">{step.number}</span>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
