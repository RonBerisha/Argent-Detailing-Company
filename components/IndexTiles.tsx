import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { unsplash } from "@/lib/data";

const tiles = [
  { href: "/services", index: "01", label: "Services", img: "1780558852670-3f49298ecc1f", alt: "Detailer polishing a car hood" },
  { href: "/gallery", index: "02", label: "Gallery", img: "1617814086906-d847a8bc6fca", alt: "Two matte black sports cars on a quay" },
  { href: "/about", index: "03", label: "About", img: "1567808291548-fc3ee04dbcf0", alt: "Black car under linear studio lights" },
];

/** Three image links into the site — the home page's whole "content". */
export function IndexTiles() {
  return (
    <nav aria-label="Explore" className="container-x py-24 md:py-36">
      <ul className="grid gap-3 md:grid-cols-3">
        {tiles.map((t, i) => (
          <li key={t.href} data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}>
            <Link href={t.href} className="group relative block aspect-[4/5] overflow-hidden bg-graphite">
              <Image
                src={unsplash(t.img)}
                alt={t.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover grayscale-[40%] transition-[transform,filter] duration-[1200ms] ease-out-expo group-hover:scale-[1.05] group-hover:grayscale-0"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                <span>
                  <span className="block font-mono text-[11px] text-silver">{t.index}</span>
                  <span className="mt-2 block font-wide text-3xl font-medium uppercase tracking-[-0.03em] md:text-4xl">
                    {t.label}
                  </span>
                </span>
                <span className="inline-flex h-12 w-12 items-center justify-center border border-pearl/30 transition-colors duration-500 group-hover:border-pearl group-hover:bg-pearl group-hover:text-ink">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
