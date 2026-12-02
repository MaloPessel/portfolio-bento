import type { ComponentType, SVGProps } from "react"
import { GithubIcon, LinkedinIcon } from "@/components/icons"

export type ContactLink = {
  href: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  external: boolean
}

export const contactLinks: ContactLink[] = [
  {
    href: "https://www.linkedin.com/in/malo-pessel-577474227",
    label: "LinkedIn",
    icon: LinkedinIcon,
    external: true,
  },
  {
    href: "https://github.com/MaloPessel",
    label: "GitHub",
    icon: GithubIcon,
    external: true,
  },
]
