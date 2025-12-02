"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Send, Loader2 } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      },
    )
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 2000)
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0D0D0D 0%, #1A1A2E 50%, #0D0D0D 100%)",
      }}
    >
      {/* Animated background streaks */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-electric-cyan to-transparent rotate-12 animate-pulse" />
        <div
          className="absolute top-1/2 -right-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-neon-lime to-transparent -rotate-12 animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/4 -left-1/4 w-1/3 h-px bg-gradient-to-r from-transparent via-ember-orange to-transparent rotate-6 animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="font-mono text-electric-cyan text-sm tracking-widest mb-4 block">// INITIATE CONTACT</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl text-ghost-white mb-6">
            Begin Your <span className="gradient-text">Mission</span>
          </h2>
          <p className="text-mist-gray text-lg max-w-2xl mx-auto">
            Ready to transform your business? Drop us a line and our operatives will be in touch within 24 hours.
          </p>
        </div>

        {isSubmitted ? (
          <div className="text-center py-12 bg-surface/30 border border-electric-cyan/30 rounded-lg">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-electric-cyan/20 flex items-center justify-center">
              <Send size={32} className="text-electric-cyan" />
            </div>
            <h3 className="font-display font-bold text-2xl text-ghost-white mb-2">Mission Received</h3>
            <p className="text-mist-gray">Our team will contact you within 24 hours.</p>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative group">
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-4 bg-surface/50 border border-border rounded-lg text-ghost-white placeholder-transparent peer focus:outline-none focus:border-electric-cyan transition-colors duration-300"
                  placeholder="Your Name"
                />
                <label
                  htmlFor="name"
                  className="absolute left-4 top-4 text-mist-gray transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-6 peer-focus:text-sm peer-focus:text-electric-cyan peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-sm"
                >
                  Your Name
                </label>
              </div>
              <div className="relative group">
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-4 bg-surface/50 border border-border rounded-lg text-ghost-white placeholder-transparent peer focus:outline-none focus:border-electric-cyan transition-colors duration-300"
                  placeholder="Email Address"
                />
                <label
                  htmlFor="email"
                  className="absolute left-4 top-4 text-mist-gray transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-6 peer-focus:text-sm peer-focus:text-electric-cyan peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-sm"
                >
                  Email Address
                </label>
              </div>
            </div>

            <div className="relative group">
              <input
                type="text"
                id="company"
                className="w-full px-4 py-4 bg-surface/50 border border-border rounded-lg text-ghost-white placeholder-transparent peer focus:outline-none focus:border-electric-cyan transition-colors duration-300"
                placeholder="Company Name"
              />
              <label
                htmlFor="company"
                className="absolute left-4 top-4 text-mist-gray transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-6 peer-focus:text-sm peer-focus:text-electric-cyan peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-sm"
              >
                Company Name (Optional)
              </label>
            </div>

            <div className="relative group">
              <select
                id="service"
                required
                className="w-full px-4 py-4 bg-surface/50 border border-border rounded-lg text-ghost-white focus:outline-none focus:border-electric-cyan transition-colors duration-300 appearance-none cursor-pointer"
              >
                <option value="" className="bg-obsidian">
                  Select Service
                </option>
                <option value="automation" className="bg-obsidian">
                  Automation & AI
                </option>
                <option value="web" className="bg-obsidian">
                  Web Development
                </option>
                <option value="custom" className="bg-obsidian">
                  Custom Software
                </option>
                <option value="outsourcing" className="bg-obsidian">
                  Outsourcing
                </option>
                <option value="management" className="bg-obsidian">
                  Management Systems
                </option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-mist-gray">
                  <path
                    d="M2 4L6 8L10 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="relative group">
              <textarea
                id="message"
                required
                rows={4}
                className="w-full px-4 py-4 bg-surface/50 border border-border rounded-lg text-ghost-white placeholder-transparent peer focus:outline-none focus:border-electric-cyan transition-colors duration-300 resize-none"
                placeholder="Mission Brief"
              />
              <label
                htmlFor="message"
                className="absolute left-4 top-4 text-mist-gray transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-6 peer-focus:text-sm peer-focus:text-electric-cyan peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-sm"
              >
                Mission Brief
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full md:w-auto px-12 py-4 bg-electric-cyan text-obsidian font-display font-bold text-lg rounded hover:bg-neon-lime transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Transmitting...
                </>
              ) : (
                <>
                  Deploy Mission
                  <Send size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
