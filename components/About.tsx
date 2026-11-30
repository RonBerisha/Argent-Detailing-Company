import Image from "next/image";
import { KeyRound, ScanSearch, ShieldCheck, Warehouse, type LucideIcon } from "lucide-react";
import { benefits, processSteps, stats, unsplash } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";

const icons: Record<(typeof benefits)[number]["icon"], LucideIcon> = {
  ShieldCheck,
  ScanSearch,
  Warehouse,
  KeyRound,
};

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden border-t border-line bg-carbon py-24 md:py-36">
      <div className="container-x">
        {/* Intro: image + manifesto */}
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="relative lg:col-span-5" data-reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
              <Image
                src={unsplash("1567808291548-fc3ee04dbcf0")}
                alt="Black car parked beneath linear studio lights in the ARGENT detailing bay"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            </div>
            <figure className="relative -mt-16 ml-auto w-[85%] border border-line bg-ink/95 p-6 backdrop-blur md:-mt-24 md:w-[78%] md:p-8">
              <blockquote className="font-serif text-xl italic leading-snug text-chrome md:text-2xl">
                “Better than delivery day.”
              </blockquote>
              <figcaption className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
                Daniel R. — Concours package
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 lg:pt-8">
            <div data-reveal>
              <SectionLabel index="03">About</SectionLabel>
              <h2
                id="about-title"
                className="mt-6 font-wide text-[clamp(2.1rem,5.2vw,4.5rem)] font-medium uppercase leading-[0.95] tracking-[-0.03em]"
              >
                No
                <br />
                <span className="font-serif text-[1.08em] font-normal normal-case italic tracking-[-0.01em] text-metal">
                  shortcuts.
                </span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-silver">
                Since 2014. One rule: nothing you won&apos;t notice today but will regret in a year.
              </p>
            </div>

            <ul className="mt-14 grid gap-px bg-line sm:grid-cols-2">
              {benefits.map((b, i) => {
                const Icon = icons[b.icon];
                return (
                  <li
                    key={b.title}
                    data-reveal
                    style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                    className="group bg-carbon p-7 transition-colors duration-500 hover:bg-graphite md:p-8"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center border border-line text-chrome transition-colors duration-500 group-hover:border-silver">
                      <Icon className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-semiwide text-lg font-medium">{b.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-silver">{b.body}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Stats */}
        <dl className="mt-24 grid grid-cols-2 gap-y-12 border-y border-line py-12 md:mt-32 md:grid-cols-4 md:py-16">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="flex flex-col-reverse gap-3 px-2 md:border-l md:border-line md:px-8 md:first:border-l-0 md:first:pl-0"
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">{s.label}</dt>
              <dd className="font-wide text-4xl font-medium tracking-[-0.03em] text-metal md:text-6xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        {/* Process */}
        <div className="mt-24 md:mt-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
            <h3 className="font-wide text-2xl font-medium uppercase tracking-[-0.02em] md:text-4xl">
              The ARGENT process
            </h3>
          </div>
          <ol className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((p, i) => (
              <li
                key={p.step}
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                className="relative bg-carbon p-7 sm:last:col-span-2 lg:last:col-span-1"
              >
                <span className="font-mono text-xs text-mute">{p.step}</span>
                <p className="mt-12 font-wide text-2xl font-medium uppercase tracking-[-0.02em]">{p.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
