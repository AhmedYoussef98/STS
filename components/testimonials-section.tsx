"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Quote } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote:
      "STS transformed our legacy systems into a modern, scalable architecture. Their stealth approach meant zero disruption to our operations.",
    author: "Sarah Chen",
    role: "CTO, TechVentures Inc.",
    company: "TechVentures",
  },
  {
    quote:
      "The speed and precision of their delivery was remarkable. What we expected to take 6 months was completed in 8 weeks.",
    author: "Marcus Rodriguez",
    role: "VP Engineering, ScaleUp Labs",
    company: "ScaleUp Labs",
  },
  {
    quote:
      "Their AI automation solution reduced our manual processing by 85%. The ROI was visible within the first month.",
    author: "Emily Watson",
    role: "Operations Director, DataFlow Corp",
    company: "DataFlow",
  },
]

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set())

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.2,
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            onEnter: () => {
              setTimeout(
                () => {
                  setRevealedCards((prev) => new Set([...prev, i]))
                },
                500 + i * 200,
              )
            },
          },
        },
      )
    })
  }, [])

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el)
    }
  }

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-gradient-to-b from-shadow to-obsidian">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-mono text-electric-cyan text-sm tracking-widest mb-4 block">// CLASSIFIED REPORTS</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-ghost-white">
            Mission <span className="text-ember-orange">Debriefs</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              ref={addToRefs}
              className="relative bg-surface/30 border border-border rounded-lg p-8 hover:border-electric-cyan/30 transition-all duration-500 group"
            >
              {/* Classified document styling */}
              <div className="absolute top-4 right-4 font-mono text-xs text-ember-orange/70 tracking-widest">
                [DECLASSIFIED]
              </div>

              <Quote size={32} className="text-electric-cyan/30 mb-6" />

              {/* Quote with redaction effect */}
              <p className="text-ghost-white leading-relaxed mb-6 relative">
                {testimonial.quote.split(" ").map((word, i) => (
                  <span
                    key={i}
                    className={`inline-block transition-all duration-300 ${
                      revealedCards.has(index) ? "bg-transparent" : "bg-ghost-white text-ghost-white"
                    }`}
                    style={{ transitionDelay: `${i * 30}ms` }}
                  >
                    {word}&nbsp;
                  </span>
                ))}
              </p>

              <div className="pt-6 border-t border-border">
                <div className="font-display font-bold text-ghost-white">{testimonial.author}</div>
                <div className="font-mono text-sm text-mist-gray">{testimonial.role}</div>
              </div>

              {/* Corner stamp */}
              <div className="absolute bottom-4 right-4 w-12 h-12 border-2 border-electric-cyan/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-mono text-xs text-electric-cyan">✓</span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-center text-mist-gray text-sm mb-6">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            {["TechCorp", "InnovateLabs", "ScaleUp", "DataFlow", "CloudNine"].map((company) => (
              <span
                key={company}
                className="font-display font-bold text-xl text-mist-gray hover:text-ghost-white transition-colors duration-300"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
