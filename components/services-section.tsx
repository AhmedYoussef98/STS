"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Bot, Code2, Cog, Globe, LayoutDashboard } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: Bot,
    title: "Automation & AI",
    description:
      "Intelligent systems that work while you sleep. Machine learning, process automation, and AI-powered solutions.",
    color: "electric-cyan",
  },
  {
    icon: Code2,
    title: "Web Development",
    description: "Lightning-fast, secure, and scalable web applications built with cutting-edge technologies.",
    color: "neon-lime",
  },
  {
    icon: Cog,
    title: "Custom Software",
    description: "Bespoke solutions engineered precisely for your unique business challenges.",
    color: "ember-orange",
  },
  {
    icon: Globe,
    title: "Outsourcing",
    description: "Elite development teams ready to deploy. Scale your capacity without the overhead.",
    color: "electric-cyan",
  },
  {
    icon: LayoutDashboard,
    title: "Management Systems",
    description: "Centralized dashboards and control systems that put you in command of your operations.",
    color: "neon-lime",
  },
]

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    // Title animation
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
      },
    )

    // Cards stagger animation
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 80, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: { each: 0.15, from: "random" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      },
    )
  }, [])

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el)
    }
  }

  const getColorClass = (color: string) => {
    switch (color) {
      case "electric-cyan":
        return "text-electric-cyan group-hover:shadow-electric-cyan/30"
      case "neon-lime":
        return "text-neon-lime group-hover:shadow-neon-lime/30"
      case "ember-orange":
        return "text-ember-orange group-hover:shadow-ember-orange/30"
      default:
        return "text-electric-cyan"
    }
  }

  const getBorderColor = (color: string) => {
    switch (color) {
      case "electric-cyan":
        return "group-hover:border-electric-cyan/50"
      case "neon-lime":
        return "group-hover:border-neon-lime/50"
      case "ember-orange":
        return "group-hover:border-ember-orange/50"
      default:
        return "group-hover:border-electric-cyan/50"
    }
  }

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 bg-obsidian relative">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="font-mono text-electric-cyan text-sm tracking-widest mb-4 block">// OUR ARSENAL</span>
          <h2 ref={titleRef} className="font-display font-bold text-4xl md:text-5xl text-ghost-white">
            Weapons of Mass <span className="gradient-text">Construction</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              ref={addToRefs}
              className={`group relative p-8 bg-shadow/50 backdrop-blur-sm border border-border rounded-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${getBorderColor(service.color)}`}
            >
              {/* Glowing border effect */}
              <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div
                  className="absolute inset-0 rounded-lg"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${service.color === "electric-cyan" ? "rgba(0, 240, 255, 0.1)" : service.color === "neon-lime" ? "rgba(173, 255, 47, 0.1)" : "rgba(255, 107, 53, 0.1)"}, transparent)`,
                  }}
                />
              </div>

              <div className={`mb-6 ${getColorClass(service.color)}`}>
                <service.icon size={48} strokeWidth={1.5} />
              </div>

              <h3 className="font-display font-bold text-xl text-ghost-white mb-3 group-hover:text-electric-cyan transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-mist-gray leading-relaxed">{service.description}</p>

              {/* Corner accent */}
              <div
                className={`absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              >
                <div
                  className={`absolute top-4 right-4 w-2 h-2 rounded-full ${service.color === "electric-cyan" ? "bg-electric-cyan" : service.color === "neon-lime" ? "bg-neon-lime" : "bg-ember-orange"}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
