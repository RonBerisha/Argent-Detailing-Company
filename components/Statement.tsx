import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { unsplash } from "@/lib/data";

/** Full-bleed cinematic band — one line, one action. */
export function Statement({ cta = true }: { cta?: boolean }) {
  return (
    <section aria-label="Our standard" className="grain relative isolate flex min-h-[85svh] items-center overflow-hidden">
      <div className="parallax absolute inset-[-12%_0] -z-10">
        <Image
          src={unsplash("1608382247609-7078eb3f9108")}
          alt="Water beading on freshly coated black paint"
          fill
          sizes="100vw"
          quality={75}
          className="object-cover"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/30 to-ink" />

      <div className="container-x" data-reveal>
        <p className="font-wide text-[clamp(3rem,11vw,11rem)] font-medium uppercase leading-[0.88] tracking-[-0.045em]">
          Gloss is
          <br />
          <span className="font-serif text-[1.1em] font-normal normal-case italic tracking-[-0.02em] text-metal">
            measured.
          </span>
        </p>
        {cta && (
          <Link
            href="/book"
            className="group mt-12 inline-flex h-14 items-center gap-8 bg-pearl px-7 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-chrome"
          >
            Book a detail
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </section>
  );
}
