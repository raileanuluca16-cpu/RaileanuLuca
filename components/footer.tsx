import { Github } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border bg-muted/30">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">© 2026 Raileanu Luca. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/raileanuluca16-cpu"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-cyan-400 transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.fiverr.com/lucaraileanu?public_mode=true"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-green-400 transition-colors"
            aria-label="Fiverr"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M23 12.5c0 .52-.18.96-.53 1.3-.35.34-.8.5-1.33.5H18.8c-.27 0-.5.1-.68.28-.18.18-.28.4-.28.68v5.74c0 .52-.18.96-.53 1.3-.35.34-.8.5-1.33.5-.52 0-.97-.17-1.33-.5-.35-.35-.53-.78-.53-1.3v-5.74c0-.27-.1-.5-.28-.68-.18-.18-.4-.28-.68-.28H1.86c-.52 0-.97-.17-1.33-.5C.18 13.46 0 13.02 0 12.5c0-.52.18-.96.53-1.3.36-.34.8-.5 1.33-.5h11.32c.27 0 .5-.1.68-.28.18-.18.28-.4.28-.68V4c0-.52.18-.96.53-1.3.36-.34.8-.5 1.33-.5.52 0 .97.17 1.33.5.35.35.53.78.53 1.3v5.74c0 .27.1.5.28.68.18.18.4.28.68.28h2.34c.52 0 .97.17 1.33.5.35.35.53.78.53 1.3z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
