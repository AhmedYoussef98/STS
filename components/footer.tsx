"use client"

import { useEffect, useRef, useState } from "react"
import { STSLogo } from "./sts-logo"
import { Github, Linkedin, Twitter } from "lucide-react"

const footerLinks = {
  services: [
    { label: "Automation & AI", href: "#services" },
    { label: "Web Development", href: "#services" },
    { label: "Custom Software", href: "#services" },
    { label: "Outsourcing", href: "#services" },
  ],
  company: [
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
}

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
]

export function Footer() {
  const [year, setYear] = useState("████")
  const yearRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const currentYear = new Date().getFullYear().toString()
    const chars = "0123456789█▓▒░"
    let iteration = 0

    const interval = setInterval(() => {
      setYear(
        currentYear
          .split("")
          .map((digit, index) => {
            if (index < iteration) {
              return currentYear[index]
            }
            return chars[Math.floor(Math.random() * chars.length)]
          })
          .join(""),
      )

      if (iteration >= currentYear.length) {
        clearInterval(interval)
        setYear(currentYear)
      }
      iteration += 0.3
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="bg-obsidian border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-6">
              <STSLogo className="w-10 h-10" glowPulse={false} />
              <span className="font-display font-bold text-xl text-ghost-white">STS</span>
            </a>
            <p className="text-mist-gray mb-6 max-w-xs">
              Stealth Solutions. Swift Results. Your vision, executed with precision.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-mist-gray hover:text-electric-cyan hover:border-electric-cyan transition-all duration-300 group"
                >
                  <social.icon size={18} className="group-hover:scale-110 transition-transform duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-ghost-white mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-mist-gray hover:text-electric-cyan transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-bold text-ghost-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-mist-gray hover:text-electric-cyan transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-bold text-ghost-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-mist-gray hover:text-electric-cyan transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-mist-gray text-sm font-mono">
            © <span ref={yearRef}>{year}</span> Secret Technical Solutions. All rights reserved.
          </p>
          <p className="text-mist-gray text-sm italic">"Stealth Solutions. Swift Results."</p>
        </div>
      </div>
    </footer>
  )
}
