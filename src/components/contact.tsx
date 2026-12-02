import { Mail } from "lucide-react"

import { contactLinks } from "@/lib/contact-links"

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className="pt-10 pb-12 sm:pt-14 sm:pb-14"
    >
      <div data-reveal="line" className="mb-10 h-px bg-fg sm:mb-12" />
      <h2
        id="contact-titre"
        data-reveal="grow"
        className="text-[clamp(3.2rem,11vw,10rem)] leading-[0.9] font-extrabold tracking-[-0.05em]"
      >
        Parlons <span className="text-accent">projet.</span>
      </h2>
      <p className="mt-6 max-w-[34rem] text-xl leading-relaxed text-body">
        Un besoin data ou web, un poste après l’alternance&nbsp;? Je réponds
        vite.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href="mailto:malo.pessel@hotmail.com"
          className="flex h-14 items-center gap-2.5 rounded-full bg-fg px-7 text-[17px] font-semibold text-bg transition-colors hover:bg-accent"
        >
          <Mail className="size-5" aria-hidden="true" />
          malo.pessel@hotmail.com
        </a>
        {contactLinks.map(({ href, label, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="flex h-14 items-center gap-2.5 rounded-full border-[1.5px] border-fg px-7 text-[17px] font-semibold transition-colors hover:bg-fg hover:text-bg"
          >
            <Icon className="size-5" aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>
    </section>
  )
}
