import type { CSSProperties } from "react"

const title = [
  "Des",
  "pipelines",
  "de",
  "données",
  "fiables,",
  "et",
  "des",
  "applis",
  "web",
  "qui",
  "tournent.",
]
const highlighted = 4

const facts = [
  { label: "Profil", value: "Data & développement web" },
  { label: "Formation", value: "Bachelor IA (Bac+3) · ETNA" },
  { label: "Ensuite", value: "MSc IA & Big Data · 2027" },
  { label: "Langues", value: "FR natif · EN B2 · ES scolaire" },
]

export function Hero() {
  return (
    <section
      id="top"
      className="grid grid-cols-1 gap-x-6 gap-y-10 pt-10 pb-16 md:pt-16 md:pb-20 lg:grid-cols-12"
    >
      <div className="lg:col-span-8">
        <p
          className="fade mb-7 flex items-center gap-2 font-mono text-sm text-muted"
          style={{ "--i": 0 } as CSSProperties}
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-emerald-500"
          />
          Alternant chez Polynom · depuis sept. 2026
        </p>
        <h1 className="text-[clamp(2.9rem,7vw,6.6rem)] leading-[0.93] font-extrabold tracking-[-0.045em] text-balance">
          {title.map((word, i) => (
            <span key={i}>
              <span
                className={i === highlighted ? "word text-accent" : "word"}
                style={{ "--i": i + 1 } as CSSProperties}
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>
        <p
          className="fade mt-7 max-w-[34rem] text-lg leading-relaxed text-body sm:text-xl"
          style={{ "--i": 13 } as CSSProperties}
        >
          Profil data et web. En 3e année de Bachelor Intelligence Artificielle
          à l’ETNA, en alternance chez Polynom&nbsp;: pipelines et analyse de
          données (Python, SQL, BigQuery, Talend) et développement web, front et
          back. Le soir&nbsp;: des jeux web.
        </p>
        <div
          className="fade mt-8 flex flex-wrap gap-3"
          style={{ "--i": 14 } as CSSProperties}
        >
          <a
            href="#projets"
            className="flex h-12 items-center rounded-full bg-fg px-6 text-[15px] font-semibold text-bg transition-colors hover:bg-accent"
          >
            Voir les projets
          </a>
          <a
            href="#contact"
            className="flex h-12 items-center rounded-full border-[1.5px] border-fg px-6 text-[15px] font-semibold transition-colors hover:bg-fg hover:text-bg"
          >
            Me contacter
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:col-span-4 lg:pt-14">
        <figure className="flex items-end gap-4">
          <picture className="unveil block w-44 shrink-0 sm:w-56">
            <source srcSet="/photo.webp" type="image/webp" />
            <img
              src="/photo.png"
              alt="Portrait de Malo Pessel"
              width={400}
              height={400}
              className="aspect-[4/5] w-full rounded-[4px] object-cover"
            />
          </picture>
          <figcaption
            className="fade font-mono text-xs leading-relaxed text-muted"
            style={{ "--i": 15 } as CSSProperties}
          >
            Les Ulis (91)
            <br />
            Île-de-France
          </figcaption>
        </figure>
        <dl
          className="fade flex flex-col font-mono text-sm text-body"
          style={{ "--i": 16 } as CSSProperties}
        >
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="flex justify-between gap-4 border-t border-line py-2.5"
            >
              <dt className="text-muted">{fact.label}</dt>
              <dd className="text-right">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
