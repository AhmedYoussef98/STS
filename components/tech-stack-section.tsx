"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const techStack = [
  { name: "React", category: "Frontend", icon: "devicon-react-original colored" },
  { name: "Next.js", category: "Framework", icon: "devicon-nextjs-original colored" },
  { name: "TypeScript", category: "Language", icon: "devicon-typescript-plain colored" },
  { name: "Node.js", category: "Backend", icon: "devicon-nodejs-plain colored" },
  { name: "Python", category: "AI/ML", icon: "devicon-python-plain colored" },
  { name: "PostgreSQL", category: "Database", icon: "devicon-postgresql-plain colored" },
  { name: "MongoDB", category: "Database", icon: "devicon-mongodb-plain colored" },
  { name: "AWS", category: "Cloud", icon: "devicon-amazonwebservices-plain-wordmark colored" },
  { name: "Docker", category: "DevOps", icon: "devicon-docker-plain colored" },
  { name: "Kubernetes", category: "DevOps", icon: "devicon-kubernetes-plain colored" },
  { name: "TensorFlow", category: "AI/ML", icon: "devicon-tensorflow-original colored" },
  { name: "GraphQL", category: "API", icon: "devicon-graphql-plain colored" },
  { name: "Redis", category: "Cache", icon: "devicon-redis-plain colored" },
]

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const marquees = document.querySelectorAll(".marquee-content")
    marquees.forEach((marquee, i) => {
      const direction = i % 2 === 0 ? -1 : 1
      gsap.to(marquee, {
        x: `${direction * 50}%`,
        duration: 30,
        repeat: -1,
        ease: "none",
        modifiers: {
          x: gsap.utils.unitize((x) => Number.parseFloat(x) % 100),
        },
      })
    })
  }, [])

  return (
    <section id="tech" ref={sectionRef} className="py-24 md:py-32 bg-obsidian relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <span className="font-mono text-electric-cyan text-sm tracking-widest mb-4 block">// OUR TOOLKIT</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-ghost-white">
            Technologies We <span className="text-neon-lime">Master</span>
          </h2>
        </div>
      </div>

      {/* Marquee rows */}
      <div className="space-y-6">
        {[0, 1].map((rowIndex) => (
          <div key={rowIndex} className="relative overflow-hidden py-4">
            <div className="marquee-content flex gap-8 whitespace-nowrap">
              {[...techStack, ...techStack].map((tech, i) => (
                <div
                  key={`${tech.name}-${i}`}
                  className="inline-flex items-center gap-3 px-6 py-3 bg-surface/30 border border-border rounded-lg hover:border-electric-cyan/50 hover:bg-surface/50 transition-all duration-300 group cursor-pointer"
                >
                  <i className={`${tech.icon} text-4xl`}></i>
                  <div>
                    <div className="font-display font-medium text-ghost-white group-hover:text-electric-cyan transition-colors duration-300">
                      {tech.name}
                    </div>
                    <div className="font-mono text-xs text-mist-gray">{tech.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Gradient overlays for smooth edges */}
      <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-obsidian to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-obsidian to-transparent pointer-events-none z-10" />
    </section>
  )
}
