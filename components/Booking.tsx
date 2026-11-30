import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { site, unsplash } from "@/lib/data";
import { BookingForm } from "./BookingForm";
import { SectionLabel } from "./SectionLabel";

const steps = ["Request", "Fixed quote in 2 hours", "Drop off — or we collect"];

export function Booking() {
  return (
    <section id="booking" aria-labelledby="booking-title" className="relative isolate overflow-hidden bg-ink py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.18]">
        <Image
          src={unsplash("1485291571150-772bcfc10da5")}
          alt=""
          fill
          sizes="100vw"
          quality={60}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      </div>

      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5" data-reveal>
          <SectionLabel index="04">Booking</SectionLabel>
          <h2
            id="booking-title"
            className="mt-6 font-wide text-[clamp(2.1rem,5.2vw,4.5rem)] font-medium uppercase leading-[0.95] tracking-[-0.03em]"
          >
            Reserve
            <br />
            <span className="font-serif text-[1.08em] font-normal normal-case italic tracking-[-0.01em] text-metal">
              your detail.
            </span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-silver">Limited cars per week. Hold your date.</p>

          <ol className="mt-12 space-y-4">
            {steps.map((title, i) => (
              <li key={title} className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-mute">0{i + 1}</span>
                <p className="font-semiwide text-lg font-medium text-pearl">{title}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col gap-2 border-t border-line pt-8 sm:flex-row sm:gap-8">
            <a href={site.phoneHref} className="inline-flex h-11 items-center gap-3 text-silver transition-colors hover:text-pearl">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex h-11 items-center gap-3 text-silver transition-colors hover:text-pearl">
              <Mail className="h-4 w-4" aria-hidden="true" />
              {site.email}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
          <div className="border border-line bg-carbon/80 p-6 backdrop-blur-xl sm:p-10 md:p-12">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
