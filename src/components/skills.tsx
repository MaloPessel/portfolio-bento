import { skillGroups } from "@/lib/skills-data"

export function Skills() {
  return (
    <section
      id="competences"
      aria-labelledby="competences-titre"
      className="py-10 sm:py-14"
    >
      <div data-reveal="line" className="mb-8 h-px bg-fg sm:mb-10" />
      <h2
        id="competences-titre"
        className="mb-8 text-[clamp(2.5rem,13.75vw,3rem)] leading-none font-extrabold tracking-[-0.04em] sm:text-6xl"
      >
        Compétences
      </h2>
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.label} data-reveal>
            <h3
              className={
                group.strong
                  ? "text-[15px] font-semibold text-accent"
                  : "text-[15px] font-semibold text-fg"
              }
            >
              {group.label}
            </h3>
            <p className="mt-0.5 mb-3 font-mono text-[12px] text-muted">
              {group.hint}
            </p>
            <ul className="flex flex-col gap-1.5 text-[17px] max-[480px]:grid max-[480px]:grid-cols-2 max-[480px]:gap-x-4">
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
