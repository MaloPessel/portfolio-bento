import { Download } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"

const links = [
  { href: "#projets", label: "Projets" },
  { href: "#parcours", label: "Parcours" },
  { href: "#competences", label: "Compétences" },
  { href: "#contact", label: "Contact" },
]

export function SiteHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-7">
      <a
        href="#top"
        className="text-lg font-extrabold tracking-tight hover:text-accent"
      >
        Malo Pessel
      </a>
      <nav
        aria-label="Navigation principale"
        className="order-last flex w-full flex-wrap gap-x-7 gap-y-2 text-[15px] font-medium sm:order-none sm:w-auto"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="py-1 transition-colors hover:text-accent"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2.5">
        <ThemeToggle />
        <a
          href="/cv.pdf"
          download="CV_Malo_Pessel.pdf"
          className="flex h-11 items-center gap-2 rounded-full border-[1.5px] border-fg px-5 text-[15px] font-semibold transition-colors hover:bg-fg hover:text-bg"
        >
          <Download className="size-4" aria-hidden="true" />
          CV<span className="sr-only"> de Malo Pessel (PDF, 198 Ko)</span>
        </a>
      </div>
    </header>
  )
}
