import { Moon, Sun } from "lucide-react"

import { useTheme } from "@/lib/theme"

/** Bascule clair/sombre — l'icône montre le thème vers lequel on passe. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Passer en thème clair" : "Passer en thème sombre"}
      title={isDark ? "Thème clair" : "Thème sombre"}
      className="flex size-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-fg text-fg transition-colors hover:bg-fg hover:text-bg"
    >
      {isDark ? (
        <Sun className="size-5" aria-hidden="true" />
      ) : (
        <Moon className="size-5" aria-hidden="true" />
      )}
    </button>
  )
}
