"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Code2, Sparkles, Zap } from "lucide-react"

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl animate-float-slow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float-slow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl animate-float-slow"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-4 py-2 text-cyan-400 text-sm font-medium animate-pulse-glow">
            <Sparkles className="w-4 h-4" />
            Available for Freelance Work
          </div>

          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight text-balance">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                Raileanu Luca
              </span>
            </h1>
            <div className="flex items-center gap-3 text-2xl md:text-3xl text-muted-foreground font-medium">
              <Code2 className="w-8 h-8 text-cyan-400" />
              Freelance Web Developer
            </div>
          </div>

          <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed max-w-xl">
            Building fast, responsive and modern websites that convert visitors into customers
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={scrollToProjects}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold px-8 py-6 text-lg transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] group"
            >
              <Zap className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              View My Work
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 font-semibold px-8 py-6 text-lg transition-all hover:scale-105"
            >
              Get In Touch
            </Button>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            {["React", "Next.js", "TypeScript", "Tailwind"].map((tech) => (
              <span
                key={tech}
                className="bg-card/50 border border-border/50 rounded-lg px-4 py-2 text-sm text-muted-foreground hover:text-cyan-400 hover:border-cyan-400/50 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-center animate-fade-in animation-delay-200">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity animate-pulse-glow" />
            <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-card bg-card">
              <Image
                src="/images/img-2758.jpg"
                alt="Raileanu Luca"
                width={400}
                height={400}
                className="rounded-full object-cover transition-transform hover:scale-110 duration-500"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
