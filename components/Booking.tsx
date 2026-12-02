import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { site, unsplash } from "@/lib/data";
import { BookingForm } from "./BookingForm";

const steps = ["Request", "Fixed quote in 2 hours", "Drop off — or we collect"];

export function Booking() {
  return (
    <section aria-label="Booking request" className="relative isolate overflow-hidden bg-ink pb-24 md:pb-36">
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
        <div className="order-last lg:order-none lg:col-span-4" data-reveal>
          <ol className="space-y-4">
            {steps.map((title, i) => (
              <li key={title} className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-mute">0{i + 1}</span>
                <p className="font-semiwide text-lg font-medium text-pearl">{title}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col gap-2 border-t border-line pt-8">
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

        <div className="lg:col-span-8" data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
          <div className="border border-line bg-carbon/80 p-6 backdrop-blur-xl sm:p-10 md:p-12">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
