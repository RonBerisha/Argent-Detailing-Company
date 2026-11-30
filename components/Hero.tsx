import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site, unsplash } from "@/lib/data";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Cinematic background */}
      <div className="absolute inset-0 -z-10 animate-settle">
        <Image
          src={unsplash("1645400379459-f6fd3d963fd4")}
          alt="Black sports car emerging from shadow in a dark studio"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={78}
          className="object-cover object-[60%_50%]"
        />
      </div>
      {/* Legibility gradients */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />

      <div className="container-x flex flex-1 flex-col justify-end pb-10 pt-32 md:pb-14 lg:pt-40">
        <p
          className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-silver animate-fade"
          style={delay(150)}
        >
          <span aria-hidden="true" className="h-px w-10 bg-silver/60" />
          {site.address.city} — Est. {site.founded}
        </p>

        <h1 className="max-w-[15ch] font-wide text-[clamp(2.45rem,9.6vw,9.5rem)] font-medium uppercase leading-[0.92] tracking-[-0.035em] text-pearl">
          <span className="line-mask">
            <span className="block animate-rise" style={delay(220)}>
              Every surface,
            </span>
          </span>
          <span className="line-mask">
            <span className="block animate-rise" style={delay(320)}>
              <em className="font-serif text-[1.08em] font-normal normal-case italic tracking-[-0.01em] text-metal">
                obsessively
              </em>
            </span>
          </span>
          <span className="line-mask">
            <span className="block animate-rise" style={delay(420)}>
              perfected.
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[minmax(0,28rem)_1fr] md:items-end">
          <p className="max-w-xs text-base leading-relaxed text-chrome/85 md:text-lg animate-fade" style={delay(620)}>
            Paint correction. Ceramic coating. Concours detailing.
          </p>

          <div className="flex flex-col gap-3 whitespace-nowrap sm:flex-row md:justify-end animate-fade" style={delay(720)}>
            <a
              href="#booking"
              className="group inline-flex h-14 items-center justify-between gap-8 bg-pearl px-7 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-chrome"
            >
              Book now
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#services"
              className="group inline-flex h-14 items-center justify-between gap-8 border border-pearl/25 px-7 font-mono text-xs uppercase tracking-[0.2em] text-pearl backdrop-blur-sm transition-colors duration-300 hover:border-pearl hover:bg-pearl/5"
            >
              Services
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Spec strip */}
        <dl
          className="mt-14 grid grid-cols-2 gap-y-6 border-t border-pearl/15 pt-6 md:mt-20 md:grid-cols-4 animate-fade"
          style={delay(860)}
        >
          {[
            ["9H", "Ceramic"],
            ["0.1µm", "Precision"],
            ["1 car", "At a time"],
            ["4.9★", "600+ clients"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse gap-1 pr-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">{label}</dt>
              <dd className="font-semiwide text-xl font-medium text-pearl md:text-2xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
