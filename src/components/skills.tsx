import { skillGroups } from "@/lib/skills-data"

export function Skills() {
  return (
    <section
      id="competences"
      aria-labelledby="competences-titre"
      className="py-20"
    >
      <div data-reveal="line" className="mb-14 h-px bg-fg" />
      <h2
        id="competences-titre"
        className="mb-10 text-6xl font-extrabold tracking-[-0.04em]"
      >
        Compétences
      </h2>
      <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
        {skillGroups.map((group) => (
          <div key={group.label} data-reveal>
            <h3
              className={
                group.strong
                  ? "mb-3 text-[15px] font-semibold text-accent"
                  : "mb-3 text-[15px] font-semibold text-muted"
              }
            >
              {group.label}
            </h3>
            <ul className="flex flex-col gap-1.5 text-[17px]">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
