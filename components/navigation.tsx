"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)

      const sections = ["hero", "about", "projects", "services", "contact"]
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const getIndicatorPosition = () => {
    const positions = {
      hero: { left: "32px", width: "62px" },
      about: { left: "110px", width: "68px" },
      projects: { left: "194px", width: "82px" },
      services: { left: "292px", width: "82px" },
      contact: { left: "390px", width: "80px" },
    }
    return positions[activeSection as keyof typeof positions] || positions.hero
  }

  const indicator = getIndicatorPosition()

  return (
    <nav
      className={cn(
        "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500",
        isScrolled ? "scale-100 opacity-100" : "scale-95 opacity-0",
      )}
    >
      <div className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-full px-8 py-4 shadow-2xl flex items-center gap-1 relative">
        <div
          className="absolute h-10 bg-cyan-400/30 rounded-full transition-all duration-300 ease-out shadow-[0_0_20px_rgba(34,211,238,0.5)]"
          style={{
            width: indicator.width,
            left: indicator.left,
          }}
        />

        <button
          onClick={() => scrollToSection("hero")}
          className={cn(
            "relative z-10 px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full",
            activeSection === "hero" ? "text-cyan-400" : "text-muted-foreground hover:text-foreground",
          )}
        >
          Home
        </button>
        <button
          onClick={() => scrollToSection("about")}
          className={cn(
            "relative z-10 px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full",
            activeSection === "about" ? "text-cyan-400" : "text-muted-foreground hover:text-foreground",
          )}
        >
          About
        </button>
        <button
          onClick={() => scrollToSection("projects")}
          className={cn(
            "relative z-10 px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full",
            activeSection === "projects" ? "text-cyan-400" : "text-muted-foreground hover:text-foreground",
          )}
        >
          Projects
        </button>
        <button
          onClick={() => scrollToSection("services")}
          className={cn(
            "relative z-10 px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full",
            activeSection === "services" ? "text-cyan-400" : "text-muted-foreground hover:text-foreground",
          )}
        >
          Services
        </button>
        <button
          onClick={() => scrollToSection("contact")}
          className={cn(
            "relative z-10 px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full",
            activeSection === "contact" ? "text-cyan-400" : "text-muted-foreground hover:text-foreground",
          )}
        >
          Contact
        </button>
      </div>
    </nav>
  )
}
