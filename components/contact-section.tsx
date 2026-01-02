"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Mail, Send, MapPin, ExternalLink } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    window.location.href = `mailto:raileanu.luca16@gmail.com?subject=Project Inquiry from ${formData.name}&body=${formData.message}`
  }

  return (
    <section id="contact" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-float-slow" />
        <div
          className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float-slow"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how I can help bring your vision to life
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-foreground">Get in Touch</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your
                  vision.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="mailto:raileanu.luca16@gmail.com"
                  className="flex items-center gap-4 text-foreground hover:text-cyan-400 transition-all group p-4 rounded-xl hover:bg-cyan-400/5 border border-transparent hover:border-cyan-400/20"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-semibold">raileanu.luca16@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl border border-border/50">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-semibold text-foreground">Romania</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="border-border/50 bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-6">
                <h4 className="text-xl font-bold mb-4 text-foreground">Connect With Me</h4>
                <div className="space-y-3">
                  <a
                    href="https://github.com/raileanuluca16-cpu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-cyan-400/10 to-blue-500/10 border border-cyan-400/20 hover:border-cyan-400/40 text-foreground hover:text-cyan-400 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-cyan-400/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Github className="w-5 h-5 text-cyan-400" />
                      </div>
                      <span className="font-semibold">GitHub</span>
                    </div>
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>

                  <a
                    href="https://www.fiverr.com/lucaraileanu?public_mode=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-green-400/10 to-emerald-500/10 border border-green-400/20 hover:border-green-400/40 text-foreground hover:text-green-400 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-400/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg
                          className="w-5 h-5 text-green-400"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M23 12.5c0 .52-.18.96-.53 1.3-.35.34-.8.5-1.33.5H18.8c-.27 0-.5.1-.68.28-.18.18-.28.4-.28.68v5.74c0 .52-.18.96-.53 1.3-.35.34-.8.5-1.33.5-.52 0-.97-.17-1.33-.5-.35-.35-.53-.78-.53-1.3v-5.74c0-.27-.1-.5-.28-.68-.18-.18-.4-.28-.68-.28H1.86c-.52 0-.97-.17-1.33-.5C.18 13.46 0 13.02 0 12.5c0-.52.18-.96.53-1.3.36-.34.8-.5 1.33-.5h11.32c.27 0 .5-.1.68-.28.18-.18.28-.4.28-.68V4c0-.52.18-.96.53-1.3.36-.34.8-.5 1.33-.5.52 0 .97.17 1.33.5.35.35.53.78.53 1.3v5.74c0 .27.1.5.28.68.18.18.4.28.68.28h2.34c.52 0 .97.17 1.33.5.35.35.53.78.53 1.3z" />
                        </svg>
                      </div>
                      <span className="font-semibold">Fiverr</span>
                    </div>
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="animate-fade-in-up animation-delay-200 border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden group h-fit">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardContent className="p-8 relative z-10">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    required
                    className="bg-background/50 border-border/50 focus:border-cyan-400 transition-all h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    required
                    className="bg-background/50 border-border/50 focus:border-cyan-400 transition-all h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground">
                    Your Message
                  </label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, timeline, and budget..."
                    rows={6}
                    required
                    className="bg-background/50 border-border/50 focus:border-cyan-400 transition-all resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold h-12 transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] group"
                  size="lg"
                >
                  <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
