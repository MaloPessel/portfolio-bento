import { ArrowUpRight } from "lucide-react"

import { projects } from "@/lib/projects-data"

const linkClass =
  "group inline-flex min-h-11 items-center gap-1 font-semibold underline decoration-[1.5px] underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
const arrowClass =
  "size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"

export function Projects() {
  return (
    <section
      id="projets"
      aria-labelledby="projets-titre"
      className="flex flex-col gap-8 py-16 sm:py-24 lg:flex-row lg:items-start lg:gap-10"
    >
      <div className="lg:sticky lg:top-28 lg:w-72 lg:shrink-0">
        <h2
          id="projets-titre"
          className="text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl"
        >
          Projets
        </h2>
        <p className="mt-3 font-mono text-sm text-muted">
          {String(projects.length).padStart(2, "0")} projets · code et démos
        </p>
      </div>

      <ol className="min-w-0 flex-1">
        {projects.map((project, i) => (
          <li key={project.name} data-reveal>
            <div data-reveal="line" className="h-px bg-line" />
            <article className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-4 py-8 transition-[padding] duration-300 hover:pl-2 motion-reduce:transition-none sm:grid-cols-[3.5rem_minmax(0,1fr)_auto]">
              <span className="pt-2.5 font-mono text-sm text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-2.5">
                <h3 className="text-[2rem] leading-tight font-semibold tracking-[-0.03em] sm:text-4xl">
                  {project.name}
                </h3>
                <p className="max-w-[40rem] text-[17px] leading-relaxed text-body">
                  {project.description}
                </p>
                <p className="font-mono text-[13px] text-muted">
                  {project.stack}
                </p>
              </div>
              <div className="col-start-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] sm:col-start-3 sm:flex-col sm:items-end sm:gap-y-0 sm:pt-0">
                {project.liveHref && (
                  <a
                    href={project.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Voir en ligne
                    <ArrowUpRight className={arrowClass} aria-hidden="true" />
                    <span className="sr-only"> : {project.name}</span>
                  </a>
                )}
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Code source
                    <ArrowUpRight className={arrowClass} aria-hidden="true" />
                    <span className="sr-only"> : {project.name}</span>
                  </a>
                )}
                {project.note && (
                  <span className="font-mono text-xs text-muted">
                    {project.note}
                  </span>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
