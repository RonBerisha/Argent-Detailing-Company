import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { formatPrice, services } from "@/lib/data";

/** Service showcase — one card per service: photo, price tag, description, one-tap booking. */
export function Services() {
  return (
    <section aria-label="Services" className="relative bg-ink pb-24 md:pb-36">
      <ul className="container-x grid gap-6 md:grid-cols-2 md:gap-8">
        {services.map((s, i) => (
          <li key={s.id} data-reveal style={{ "--reveal-delay": `${(i % 2) * 120}ms` } as React.CSSProperties}>
            <article
              aria-labelledby={`svc-${s.id}`}
              className="group flex h-full flex-col border border-line bg-carbon transition-colors duration-500 hover:border-silver/40"
            >
              {/* Photo + price tag */}
              <div className="relative aspect-[4/3] overflow-hidden bg-graphite">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes="(min-width: 1440px) 680px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover grayscale-[30%] transition-[transform,filter] duration-[1200ms] ease-out-expo group-hover:scale-[1.04] group-hover:grayscale-0"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-carbon via-transparent to-transparent" />
                <span className="absolute left-5 top-5 font-mono text-[11px] text-chrome md:left-7 md:top-7">{s.index}</span>
                <p className="absolute right-5 top-5 border border-pearl/25 bg-ink/70 px-4 py-2.5 text-right backdrop-blur-md md:right-7 md:top-7">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-silver">From</span>
                  <span className="font-semiwide text-2xl font-medium leading-none text-pearl">{formatPrice(s.priceFrom)}</span>
                </p>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h2
                  id={`svc-${s.id}`}
                  className="font-wide text-2xl font-medium uppercase leading-none tracking-[-0.02em] md:text-3xl"
                >
                  {s.name}
                </h2>
                <p className="mt-4 max-w-prose leading-relaxed text-silver">{s.description}</p>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                  {s.includes.join("  ·  ")}
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {s.duration}
                  </span>
                  <Link
                    href={`/book?service=${s.id}`}
                    aria-label={`Book ${s.name}`}
                    className="group/btn inline-flex h-12 items-center gap-3 bg-pearl px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-chrome"
                  >
                    Book
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
