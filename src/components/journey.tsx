import { education, experience, type Step } from "@/lib/journey-data"

function Column({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <div>
      <h3 className="mb-2 font-mono text-[13px] font-medium tracking-[0.08em] text-muted uppercase">
        {title}
      </h3>
      <ol>
        {steps.map((step) => (
          <li
            key={step.role + step.when}
            data-reveal
            className="border-t border-line py-5"
          >
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[21px] font-semibold tracking-tight">
              {step.role}
              {step.status && (
                <span className="rounded-full border border-accent px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-normal text-accent uppercase">
                  {step.status}
                </span>
              )}
            </p>
            <p className="mt-1.5 font-mono text-[13px] text-muted">
              {step.when}
            </p>
            <p className="mt-2.5 max-w-[34rem] text-base leading-relaxed text-body">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Journey() {
  return (
    <section
      id="parcours"
      aria-labelledby="parcours-titre"
      className="py-14 sm:py-20"
    >
      <div data-reveal="line" className="mb-10 h-px bg-fg sm:mb-14" />
      <h2
        id="parcours-titre"
        className="mb-8 text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl"
      >
        Parcours
      </h2>
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        <Column title="Expérience" steps={experience} />
        <Column title="Formation" steps={education} />
      </div>
    </section>
  )
}
