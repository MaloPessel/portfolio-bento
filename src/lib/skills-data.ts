export type SkillGroup = {
  label: string
  /** Précise d'où vient la compétence (affiché sous le titre du groupe). */
  hint: string
  strong: boolean
  items: string[]
}

/**
 * Groupées par degré de pratique plutôt que par catégorie technique : ce qui
 * sert chez Polynom d'abord, puis ce qui est démontré dans les projets, puis
 * ce qui a été vu en cours. À tenir à jour quand une techno change de groupe.
 */
export const skillGroups: SkillGroup[] = [
  {
    label: "En entreprise",
    hint: "Au quotidien chez Polynom",
    strong: true,
    items: [
      "Python",
      "SQL",
      "BigQuery",
      "Talend",
      "Pipelines de données",
      "Développement web front et back",
    ],
  },
  {
    label: "Dans mes projets",
    hint: "Code public, démos en ligne",
    strong: false,
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Firebase",
      "Phaser",
      "Docker Compose",
      "Vitest · Playwright",
      "GitHub Actions",
    ],
  },
  {
    label: "En formation",
    hint: "Licence et Bachelor",
    strong: false,
    items: [
      "Java",
      "C · C++",
      "C#",
      "PHP",
      "OCaml",
      "Vue 3 · Angular",
      "PostgreSQL · Redis",
      "pytest",
    ],
  },
  {
    label: "Outils",
    hint: "Environnement de travail",
    strong: false,
    items: ["Git", "Linux · Bash", "Docker", "Netlify", "IntelliJ · VS Code"],
  },
]
