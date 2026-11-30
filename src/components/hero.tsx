import type { CSSProperties } from "react"

const title = [
  "Des",
  "pipelines",
  "de",
  "données",
  "fiables,",
  "et",
  "des",
  "jeux",
  "pour",
  "le",
  "plaisir.",
]
const highlighted = 4

const facts = [
  { label: "Formation", value: "Master IA & Big Data · ETNA" },
  { label: "Poste", value: "Data Engineer / Scientist" },
  { label: "Langues", value: "FR natif · EN B2 · ES scolaire" },
]

export function Hero() {
  return (
    <section
      id="top"
      className="grid grid-cols-1 gap-x-6 gap-y-10 pt-16 pb-20 md:grid-cols-12 md:pt-24"
    >
      <div className="md:col-span-8">
        <p
          className="fade mb-7 flex items-center gap-2 font-mono text-sm text-muted"
          style={{ "--i": 0 } as CSSProperties}
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-emerald-500"
          />
          Alternant Data chez Polynom · depuis sept. 2026
        </p>
        <h1 className="text-[clamp(3.2rem,8.6vw,8.4rem)] leading-[0.93] font-extrabold tracking-[-0.045em] text-balance">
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
          className="fade mt-8 max-w-[34rem] text-xl leading-relaxed text-body"
          style={{ "--i": 13 } as CSSProperties}
        >
          Étudiant en Master IA &amp; Big Data à l’ETNA, en alternance chez
          Polynom jusqu’en 2028. Au travail&nbsp;: Python, SQL, BigQuery,
          Talend. Le soir&nbsp;: des applis et des jeux web.
        </p>
      </div>

      <div className="flex flex-col justify-end gap-6 md:col-span-4">
        <figure className="flex items-end gap-4">
          <picture className="unveil block w-44 shrink-0 sm:w-52">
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
