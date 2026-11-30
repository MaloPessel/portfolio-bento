export type SkillGroup = {
  label: string
  strong: boolean
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Data & BDD",
    strong: true,
    items: [
      "SQL",
      "BigQuery",
      "Talend",
      "Pipelines de données",
      "PostgreSQL",
      "Redis",
      "Firebase",
    ],
  },
  {
    label: "Programmation",
    strong: false,
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Java",
      "C++",
      "C#",
      "PHP",
      "OCaml",
      "Bash",
      "HTML/CSS",
    ],
  },
  {
    label: "Web",
    strong: false,
    items: ["React", "Vue 3", "Angular", "Tailwind CSS", "shadcn/ui", "Phaser"],
  },
  {
    label: "DevOps & qualité",
    strong: false,
    items: [
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "Netlify",
      "Vitest",
      "Playwright",
      "pytest",
    ],
  },
  {
    label: "Environnement",
    strong: false,
    items: ["Git", "Linux", "IntelliJ / VS Code"],
  },
]
