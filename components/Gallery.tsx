"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { Expand } from "lucide-react";
import { gallery, galleryCategories, type GalleryItem } from "@/lib/data";
import { SectionLabel } from "./SectionLabel";
import { Lightbox } from "./Lightbox";

type Filter = (typeof galleryCategories)[number];

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const items = useMemo<GalleryItem[]>(
    () => (filter === "All" ? gallery : gallery.filter((g) => g.category === filter)),
    [filter],
  );
  const isAll = filter === "All";

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative bg-ink py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal>
            <SectionLabel index="02">Gallery</SectionLabel>
            <h2
              id="gallery-title"
              className="mt-6 font-wide text-[clamp(2.1rem,5.2vw,4.5rem)] font-medium uppercase leading-[0.95] tracking-[-0.03em]"
            >
              The
              <br />
              <span className="font-serif text-[1.08em] font-normal normal-case italic tracking-[-0.01em] text-metal">
                work.
              </span>
            </h2>
          </div>

          <div data-reveal>
            <p id="gallery-filter-label" className="sr-only">
              Filter gallery by service
            </p>
            <div
              role="group"
              aria-labelledby="gallery-filter-label"
              className="-mx-1 flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none]"
            >
              {galleryCategories.map((cat) => {
                const count = cat === "All" ? gallery.length : gallery.filter((g) => g.category === cat).length;
                const pressed = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setFilter(cat)}
                    className={`inline-flex h-11 shrink-0 items-center gap-2 border px-4 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                      pressed
                        ? "border-pearl bg-pearl text-ink"
                        : "border-line text-silver hover:border-silver hover:text-pearl"
                    }`}
                  >
                    {cat}
                    <span className={pressed ? "text-ink/60" : "text-mute"}>{String(count).padStart(2, "0")}</span>
                  </button>
                );
              })}
            </div>
            <p className="sr-only" aria-live="polite">
              Showing {items.length} {filter === "All" ? "" : filter.toLowerCase()} photos
            </p>
          </div>
        </div>

        <ul
          className={`mt-14 grid gap-2 md:mt-20 md:gap-3 ${
            isAll
              ? "grid-flow-dense grid-cols-2 auto-rows-[52vw] md:grid-cols-4 md:auto-rows-[22vw] xl:auto-rows-[300px]"
              : "grid-cols-2 auto-rows-[52vw] md:grid-cols-3 md:auto-rows-[34vw] xl:auto-rows-[460px]"
          }`}
        >
          {items.map((item, i) => (
            <li key={item.id} className={`animate-fade ${isAll ? item.span : "first:col-span-2 md:first:col-span-1"}`} style={{ animationDelay: `${i * 45}ms` }}>
              <button
                type="button"
                ref={(el) => {
                  if (el) triggerRefs.current.set(item.id, el);
                  else triggerRefs.current.delete(item.id);
                }}
                onClick={() => setOpenIndex(i)}
                aria-label={`View larger: ${item.title}`}
                aria-haspopup="dialog"
                className="group relative block h-full w-full overflow-hidden bg-graphite text-left"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={
                    isAll && item.span.includes("col-span-2")
                      ? "(min-width: 768px) 50vw, 50vw"
                      : "(min-width: 768px) 33vw, 50vw"
                  }
                  className="object-cover grayscale-[35%] transition-[transform,filter] duration-[1100ms] ease-out-expo group-hover:scale-[1.045] group-hover:grayscale-0 group-focus-visible:scale-[1.045] group-focus-visible:grayscale-0"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 md:p-5">
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-silver md:text-[10px]">
                      {item.category}
                    </span>
                    <span className="mt-1 line-clamp-2 text-sm leading-snug text-pearl md:block md:truncate md:translate-y-1 md:text-[15px] md:transition-transform md:duration-500 md:group-hover:translate-y-0">
                      {item.title}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-9 w-9 shrink-0 items-center justify-center border border-pearl/30 bg-ink/40 opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 md:inline-flex"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox
        items={items}
        index={openIndex}
        onChange={setOpenIndex}
        onClose={(lastIndex) => {
          setOpenIndex(null);
          const item = items[lastIndex];
          if (item) triggerRefs.current.get(item.id)?.focus({ preventScroll: true });
        }}
      />
    </section>
  );
}
