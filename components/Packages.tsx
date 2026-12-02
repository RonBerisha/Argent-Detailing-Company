import { Check } from "lucide-react";
import { formatPrice, packages } from "@/lib/data";
import { BookServiceLink } from "./BookServiceLink";

export function Packages() {
  return (
    <section aria-labelledby="packages-title" className="relative border-t border-line bg-carbon py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-silver">Packages</p>
            <h2
              id="packages-title"
              className="mt-5 font-wide text-[clamp(1.9rem,4vw,3.25rem)] font-medium uppercase leading-[0.95] tracking-[-0.03em]"
            >
              Pick your{" "}
              <span className="font-serif text-[1.08em] font-normal normal-case italic tracking-[-0.01em] text-metal">
                level.
              </span>
            </h2>
          </div>
        </div>

        <ul className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-3 lg:gap-8">
          {packages.map((p, i) => (
            <li
              key={p.id}
              data-reveal
              style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
              className={`group relative flex flex-col p-8 transition-colors duration-500 md:p-10 ${
                p.featured ? "aura z-10 bg-graphite lg:-my-6 lg:py-16" : "border border-line bg-carbon hover:border-silver/40"
              }`}
            >
              {p.featured && (
                <>
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-chrome to-transparent" />
                  <span className="absolute right-6 top-6 border border-chrome/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-chrome md:right-8 md:top-8">
                    Most requested
                  </span>
                </>
              )}

              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
                0{i + 1} — {p.duration}
              </p>
              <h3 className="mt-8 font-wide text-3xl font-medium uppercase tracking-[-0.02em]">{p.name}</h3>
              <p className="mt-2 font-serif text-lg italic text-silver">{p.tagline}</p>

              <p className="mt-10 flex items-baseline gap-2">
                <span className="font-semiwide text-5xl font-medium tracking-[-0.02em] text-pearl md:text-6xl">
                  {formatPrice(p.price)}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">incl. VAT</span>
              </p>

              <div aria-hidden="true" className="my-8 h-px bg-line" />

              <ul className="flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-chrome">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              <BookServiceLink
                serviceId={p.id}
                label={`Reserve the ${p.name} package`}
                className={`mt-10 h-14 justify-between px-6 font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                  p.featured
                    ? "bg-pearl font-medium text-ink hover:bg-chrome"
                    : "border border-line text-pearl hover:border-pearl hover:bg-pearl/5"
                }`}
              >
                Reserve {p.name}
              </BookServiceLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
