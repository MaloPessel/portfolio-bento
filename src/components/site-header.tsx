import { useEffect, useState } from "react"
import { Download } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"

const links = [
  { href: "#projets", label: "Projets" },
  { href: "#parcours", label: "Parcours" },
  { href: "#competences", label: "Compétences" },
  { href: "#contact", label: "Contact" },
]

/**
 * En-tête collant : discret en haut de page, il prend un fond et un filet
 * dès qu'on a défilé, pour que la navigation reste à portée sur une page
 * longue.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-50 rounded-full bg-fg px-5 py-3 font-semibold text-bg focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Aller au contenu
      </a>
      <header
        className={
          "sticky top-0 z-40 -mx-5 bg-bg px-5 transition-[box-shadow] duration-300 sm:-mx-10 sm:px-10 " +
          (scrolled ? "shadow-[0_1px_0_var(--line)]" : "")
        }
      >
        <div
          className={
            "flex flex-wrap items-center justify-between gap-x-6 transition-[padding] duration-300 lg:py-5 " +
            (scrolled ? "pt-2 pb-0.5" : "pt-4 pb-1")
          }
        >
          <a
            href="#top"
            className="flex min-h-11 items-center text-lg font-extrabold tracking-tight hover:text-accent"
          >
            Malo Pessel
          </a>
          {/* Toujours visible, sur une seule ligne : sur mobile la page est
              longue, la navigation doit rester à portée pendant le défilement. */}
          <nav
            aria-label="Navigation principale"
            className="order-last -mx-2.5 flex w-[calc(100%+1.25rem)] justify-between text-[15px] font-medium max-[360px]:-mx-1.5 max-[360px]:w-[calc(100%+0.75rem)] max-[360px]:text-sm sm:justify-start sm:gap-x-4 lg:order-none lg:mx-0 lg:w-auto lg:justify-start lg:gap-x-2"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center px-2.5 whitespace-nowrap transition-colors hover:text-accent max-[360px]:px-1.5 lg:px-3"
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
              <span className="sm:hidden">CV</span>
              <span className="hidden sm:inline">Télécharger le CV</span>
              <span className="sr-only"> (PDF)</span>
            </a>
          </div>
        </div>
      </header>
    </>
  )
}
