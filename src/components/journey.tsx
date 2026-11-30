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
            <p className="text-[21px] font-semibold tracking-tight">
              {step.role}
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
    <section id="parcours" aria-labelledby="parcours-titre" className="py-20">
      <div data-reveal="line" className="mb-14 h-px bg-fg" />
      <h2
        id="parcours-titre"
        className="mb-10 text-6xl font-extrabold tracking-[-0.04em]"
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
