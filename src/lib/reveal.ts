import { useEffect } from "react"

/**
 * Révèle au scroll les éléments marqués [data-reveal] (une seule fois).
 * Pose .motion sur <html> pour activer l'état masqué : sans JS, ou si
 * l'appareil demande moins d'animations, tout reste visible tel quel.
 */
export function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduce.matches || !("IntersectionObserver" in window)) return

    const root = document.documentElement
    root.classList.add("motion")

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add("is-visible")
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    )

    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      root.classList.remove("motion")
    }
  }, [])
}
