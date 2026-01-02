"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const skills = [
  { name: "Next.js", level: 95, color: "bg-foreground" },
  { name: "HTML", level: 98, color: "bg-[#E34F26]" },
  { name: "CSS", level: 95, color: "bg-[#1572B6]" },
  { name: "JavaScript", level: 90, color: "bg-[#F7DF1E]" },
  { name: "React", level: 92, color: "bg-[#61DAFB]" },
  { name: "TypeScript", level: 88, color: "bg-[#3178C6]" },
]

const experience = [
  { year: "2024", title: "Senior Freelance Developer", desc: "Building modern web applications" },
  { year: "2023", title: "Full-Stack Developer", desc: "E-commerce and business websites" },
  { year: "2022", title: "Frontend Specialist", desc: "Responsive UI/UX implementation" },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <h2
          className={cn(
            "text-5xl md:text-6xl font-bold text-center mb-20 text-foreground transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <Card
            className={cn(
              "p-8 bg-card/50 backdrop-blur border-border/50 shadow-2xl transition-all duration-1000 delay-200 hover:shadow-primary/20",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
            )}
          >
            <h3 className="text-2xl font-bold mb-4 text-primary">Who I Am</h3>
            <p className="text-base leading-relaxed text-foreground/90 mb-4">
              I'm a passionate freelance web developer with a keen eye for detail and a love for creating exceptional
              digital experiences. With years of experience in modern web technologies, I specialize in building fast,
              responsive, and user-friendly applications.
            </p>
            <p className="text-base leading-relaxed text-foreground/80">
              My approach combines clean code, modern design principles, and performance optimization to deliver
              projects that not only look great but perform exceptionally well.
            </p>
          </Card>

          <Card
            className={cn(
              "p-8 bg-card/50 backdrop-blur border-border/50 shadow-2xl transition-all duration-1000 delay-300 hover:shadow-primary/20",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10",
            )}
          >
            <h3 className="text-2xl font-bold mb-6 text-primary">Experience</h3>
            <div className="space-y-6">
              {experience.map((item, i) => (
                <div key={i} className="relative pl-8 border-l-2 border-primary/30">
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary animate-pulse" />
                  <div className="text-sm text-primary font-semibold mb-1">{item.year}</div>
                  <div className="text-lg font-semibold text-foreground mb-1">{item.title}</div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card
          className={cn(
            "p-8 md:p-12 bg-card/50 backdrop-blur border-border/50 shadow-2xl transition-all duration-1000 delay-500",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <h3 className="text-2xl font-bold mb-8 text-primary">Technical Skills</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, i) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-foreground">{skill.name}</span>
                  <span className="text-sm text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="h-3 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: isVisible ? `${skill.level}%` : "0%",
                      transitionDelay: `${600 + i * 100}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
