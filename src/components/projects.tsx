import { ArrowUpRight } from "lucide-react"

import { companyWork, projects, type Project } from "@/lib/projects-data"

const linkClass =
  "group inline-flex min-h-11 items-center gap-1 font-semibold underline decoration-[1.5px] underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
const arrowClass =
  "size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"

const labelClass =
  "mb-2 font-mono text-[13px] font-medium tracking-[0.08em] text-muted uppercase"

const personal = projects.filter((project) => !project.school)
const featured = personal.filter((project) => project.image)
const others = personal.filter((project) => !project.image)
const school = projects.filter((project) => project.school)

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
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
        <span className="font-mono text-xs text-muted">{project.note}</span>
      )}
    </>
  )
}

/** Travail chez Polynom : pas de capture ni de code public, renvoie au parcours. */
function CompanyWork() {
  return (
    <article
      data-reveal
      className="flex flex-col gap-2.5 border-t border-line pt-7 pb-10 sm:pb-12"
    >
      <h4 className="text-[2rem] leading-tight font-semibold tracking-[-0.03em] sm:text-4xl">
        {companyWork.name}
      </h4>
      <p className="max-w-[40rem] text-[17px] leading-relaxed text-body">
        {companyWork.description}
      </p>
      <p className="font-mono text-[13px] text-muted">{companyWork.stack}</p>
      <div className="text-[15px]">
        <a href="#parcours" className={linkClass}>
          Voir le parcours
        </a>
      </div>
    </article>
  )
}

/** Projet mis en avant : capture d'écran, nom en grand, description complète. */
function FeaturedProject({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  return (
    <li data-reveal>
      <div data-reveal="line" className="h-px bg-line" />
      <article className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-5 py-8 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:py-10">
        <span className="pt-2.5 font-mono text-sm text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex flex-col gap-2.5">
          <h4 className="text-[2rem] leading-tight font-semibold tracking-[-0.03em] sm:text-4xl">
            {project.name}
          </h4>
          <p className="max-w-[40rem] text-[17px] leading-relaxed text-body">
            {project.description}
          </p>
          <p className="font-mono text-[13px] text-muted">{project.stack}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px]">
            <ProjectLinks project={project} />
          </div>
        </div>
        <img
          src={project.image}
          alt={`Capture d'écran de ${project.name}`}
          width={1120}
          height={700}
          loading="lazy"
          decoding="async"
          className="col-span-2 aspect-[16/10] w-full rounded-[4px] border border-line object-cover sm:col-start-2 sm:col-end-3"
        />
      </article>
    </li>
  )
}

/** Autres projets : une ligne compacte chacun, sans capture. */
function OtherProject({ project }: { project: Project }) {
  return (
    <li data-reveal className="border-t border-line">
      <article className="grid gap-x-6 gap-y-2 py-5 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-col gap-1.5">
          <h4 className="text-xl font-semibold tracking-[-0.02em]">
            {project.name}
          </h4>
          <p className="max-w-[40rem] text-base leading-relaxed text-body">
            {project.description}
          </p>
          <p className="font-mono text-[13px] text-muted">{project.stack}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 text-[15px] sm:flex-col sm:items-end">
          <ProjectLinks project={project} />
        </div>
      </article>
    </li>
  )
}

export function Projects() {
  return (
    <section
      id="projets"
      aria-labelledby="projets-titre"
      className="pt-4 pb-10 sm:pb-14"
    >
      <div data-reveal="line" className="mb-10 h-px bg-fg sm:mb-14" />
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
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

        <div className="min-w-0 flex-1">
          <h3 className={labelClass}>En entreprise</h3>
          <CompanyWork />

          <h3 className={labelClass}>Projets personnels</h3>
          <ol>
            {featured.map((project, i) => (
              <FeaturedProject key={project.name} project={project} index={i} />
            ))}
          </ol>

          <h3 className={`mt-6 ${labelClass}`}>Autres projets personnels</h3>
          <ul>
            {others.map((project) => (
              <OtherProject key={project.name} project={project} />
            ))}
          </ul>

          <h3 className={`mt-10 ${labelClass}`}>Projets d’école</h3>
          <ul>
            {school.map((project) => (
              <OtherProject key={project.name} project={project} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
