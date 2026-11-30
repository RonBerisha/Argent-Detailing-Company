import Image from "next/image";
import { unsplash } from "@/lib/data";

/** Full-bleed cinematic band — one line, maximum weight. */
export function Statement() {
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
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/30 to-carbon" />

      <div className="container-x" data-reveal>
        <p className="font-wide text-[clamp(3rem,11vw,11rem)] font-medium uppercase leading-[0.88] tracking-[-0.045em]">
          Gloss is
          <br />
          <span className="font-serif text-[1.1em] font-normal normal-case italic tracking-[-0.02em] text-metal">
            measured.
          </span>
        </p>
      </div>
    </section>
  );
}
