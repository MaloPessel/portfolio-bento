import { Contact } from "@/components/contact"
import { Hero } from "@/components/hero"
import { Journey } from "@/components/journey"
import { Marquee } from "@/components/marquee"
import { Projects } from "@/components/projects"
import { SiteHeader } from "@/components/site-header"
import { Skills } from "@/components/skills"
import { useReveal } from "@/lib/reveal"

export function App() {
  useReveal()

  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
      <SiteHeader />
      <div className="h-px bg-fg" />
      <main id="contenu">
        <Hero />
        <Marquee />
        <Projects />
        <Journey />
        <Skills />
        <Contact />
      </main>
      <footer className="flex flex-wrap justify-between gap-3 border-t border-line py-8 font-mono text-[13px] text-muted">
        <span>© 2026 Malo Pessel</span>
        <span>Rugby en club depuis 7 ans · Jeux vidéo · Musique</span>
      </footer>
    </div>
  )
}

export default App
