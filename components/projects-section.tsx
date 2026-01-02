"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"
import { useState } from "react"

const projects = [
  {
    title: "Restaurant Website",
    description:
      "Elegant restaurant website featuring interactive menu, online reservations, and beautiful food gallery",
    image: "/modern-restaurant-website.png",
    tags: ["React", "Next.js", "Tailwind"],
    color: "from-orange-500/20 to-red-500/20",
    liveUrl: "https://restaurantport.netlify.app/",
    githubUrl: "https://github.com/raileanuluca16-cpu",
  },
  {
    title: "Landing Page",
    description:
      "High-converting modern landing page with smooth animations, responsive design, and optimized performance",
    image: "/modern-landing-page.png",
    tags: ["Next.js", "Framer Motion", "TypeScript"],
    color: "from-blue-500/20 to-cyan-500/20",
    liveUrl: "https://landingpageport.netlify.app/",
    githubUrl: "https://github.com/raileanuluca16-cpu",
  },
  {
    title: "Fitness Website",
    description: "Dynamic fitness platform with workout plans, progress tracking, and membership management system",
    image: "/fitness-app-workout-tracking.png",
    tags: ["React", "Node.js", "MongoDB"],
    color: "from-green-500/20 to-emerald-500/20",
    liveUrl: "https://fitnessporto.netlify.app/",
    githubUrl: "https://github.com/raileanuluca16-cpu",
  },
  {
    title: "E-Commerce Store",
    description: "Full-featured online store with shopping cart, payment integration, and admin dashboard",
    image: "/ecommerce-website-product-page.jpg",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    color: "from-purple-500/20 to-pink-500/20",
    liveUrl: "https://papaya-souffle-b1ed9f.netlify.app/",
    githubUrl: "https://github.com/raileanuluca16-cpu",
  },
]

export function ProjectsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="projects" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl animate-float-slow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-float-slow"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of my recent work showcasing modern web development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden transition-all duration-500 hover:-translate-y-2 animate-fade-in-up border-border/50 bg-card/50 backdrop-blur-sm"
              style={{ animationDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="object-cover w-full h-full transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      className="bg-cyan-500 hover:bg-cyan-400 text-white shadow-lg hover:shadow-cyan-500/50 transition-all"
                      asChild
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 relative z-10">
                <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs px-3 py-1 rounded-full border transition-all ${
                        hoveredIndex === index
                          ? "bg-cyan-400/20 border-cyan-400/50 text-cyan-400"
                          : "bg-muted border-border text-muted-foreground"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>

              {/* Shine effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
