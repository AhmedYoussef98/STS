"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { STSLogo } from "./sts-logo"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Tech", href: "#tech" },
  { label: "Contact", href: "#contact" },
]

export function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 2.5, ease: "power2.out" },
    )
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-obsidian/90 backdrop-blur-md border-b border-border" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <STSLogo className="w-10 h-10" glowPulse={false} />
          <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
            <span className="text-ghost-white">Secret</span>
            <span className="text-electric-cyan">Technical</span>
            <span className="text-ghost-white">Solutions</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-mist-gray hover:text-electric-cyan transition-colors duration-200 text-sm font-medium relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-electric-cyan transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 bg-electric-cyan text-obsidian font-semibold text-sm rounded hover:bg-electric-cyan/90 transition-all duration-200 hover:shadow-lg hover:shadow-electric-cyan/20"
          >
            Initiate Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-ghost-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-obsidian/95 backdrop-blur-md border-t border-border">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-ghost-white hover:text-electric-cyan transition-colors duration-200 text-lg font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-3 bg-electric-cyan text-obsidian font-semibold text-center rounded mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Initiate Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
