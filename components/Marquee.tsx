const words = ["Paint Correction", "Ceramic Coating", "Interior", "Exterior", "Concours"];

/** Oversized outlined ticker — pure CSS, decorative only. */
export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="text-outline font-wide text-[clamp(3rem,9vw,8.5rem)] font-semibold uppercase leading-none tracking-[-0.04em] transition-colors duration-500 hover:text-pearl">
            {w}
          </span>
          <span className="mx-[4vw] h-3 w-3 rotate-45 bg-silver/60 md:h-4 md:w-4" />
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y border-line bg-ink py-10 md:py-14">
      <div className="flex w-max animate-marquee">
        {row}
        {row}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
