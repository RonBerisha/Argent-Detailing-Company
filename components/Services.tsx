"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Check, Clock } from "lucide-react";
import { services } from "@/lib/data";
import { BookServiceLink } from "./BookServiceLink";
import { SectionLabel } from "./SectionLabel";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export function Services() {
  const [active, setActive] = useState(0);
  const rowRefs = useRef<(HTMLElement | null)[]>([]);

  // On large screens, the sticky image follows whichever service is centred.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    if (!mq.matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rowRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = services[active];

  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-ink py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7" data-reveal>
            <SectionLabel index="01">Services</SectionLabel>
            <h2
              id="services-title"
              className="mt-6 font-wide text-[clamp(2.1rem,5.2vw,4.5rem)] font-medium uppercase leading-[0.95] tracking-[-0.03em]"
            >
              Four disciplines.
              <br />
              <span className="font-serif text-[1.08em] font-normal normal-case italic tracking-[-0.01em] text-metal">
                One standard.
              </span>
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Sticky visual (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
                {services.map((s, i) => (
                  <Image
                    key={s.id}
                    src={s.image.src}
                    alt={i === active ? s.image.alt : ""}
                    aria-hidden={i !== active}
                    fill
                    sizes="(min-width: 1440px) 560px, 40vw"
                    className={`object-cover transition-[opacity,transform] duration-[1200ms] ease-out-expo ${
                      i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                    }`}
                  />
                ))}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6" aria-live="polite">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver">
                      {current.index} / 0{services.length}
                    </p>
                    <p className="mt-2 font-semiwide text-lg font-medium uppercase">{current.name}</p>
                  </div>
                  <p className="text-right">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-silver">From</span>
                    <span className="font-semiwide text-3xl font-medium">{usd(current.priceFrom)}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Service list */}
          <ol className="lg:col-span-7">
            {services.map((s, i) => (
              <li
                key={s.id}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                data-index={i}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group border-t border-line py-10 transition-opacity duration-500 last:border-b md:py-14 ${
                  active === i ? "lg:opacity-100" : "lg:opacity-45 lg:hover:opacity-100"
                }`}
              >
                <article aria-labelledby={`svc-${s.id}`} data-reveal>
                  {/* Mobile / tablet image */}
                  <div className="relative mb-8 aspect-[16/10] overflow-hidden bg-graphite lg:hidden">
                    <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 768px) 90vw, 100vw" className="object-cover" />
                  </div>

                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-mute">{s.index}</span>
                      <h3
                        id={`svc-${s.id}`}
                        className="font-wide text-2xl font-medium uppercase leading-none tracking-[-0.02em] md:text-[2.6rem]"
                      >
                        {s.name}
                      </h3>
                    </div>
                    <p className="shrink-0 text-right">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-mute">From</span>
                      <span className="font-semiwide text-xl font-medium md:text-2xl">{usd(s.priceFrom)}</span>
                    </p>
                  </div>

                  <div className="mt-6 grid gap-8 md:ml-10 md:grid-cols-2">
                    <div>
                      <p className="font-serif text-2xl italic text-chrome md:text-3xl">{s.short}</p>
                    </div>
                    <div>
                      <ul className="space-y-2.5">
                        {s.includes.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm text-chrome">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {s.duration}
                        </span>
                        <BookServiceLink
                          serviceId={s.id}
                          label={`Book ${s.name}`}
                          className="h-11 font-mono text-[11px] uppercase tracking-[0.2em] text-pearl underline decoration-pearl/30 underline-offset-[6px] transition-colors hover:decoration-pearl"
                        >
                          Book this service
                        </BookServiceLink>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
