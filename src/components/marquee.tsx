import { Fragment } from "react"

const tech = [
  "Python",
  "SQL",
  "BigQuery",
  "Talend",
  "PostgreSQL",
  "Redis",
  "TypeScript",
  "React",
  "Vue 3",
  "Angular",
  "Docker",
  "Firebase",
]

/** Bandeau décoratif : la liste complète des compétences est plus bas. */
export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee-wrap overflow-hidden border-y border-line py-4 font-mono text-[15px] text-muted"
    >
      <div className="marquee flex w-max">
        {[...tech, ...tech].map((name, i) => (
          <Fragment key={i}>
            <span className="px-5 whitespace-nowrap">{name}</span>
            <span className="text-accent">✦</span>
          </Fragment>
        ))}
      </div>
    </div>
  )
}
