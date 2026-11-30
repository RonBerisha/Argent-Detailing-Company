"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/lib/data";

type Props = {
  items: GalleryItem[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: (lastIndex: number) => void;
};

/**
 * Accessible lightbox built on the native <dialog> element:
 * modal focus containment + Esc come from the platform; we add arrow-key
 * navigation, swipe gestures, backdrop click, scroll lock and neighbour preloading.
 */
export function Lightbox({ items, index, onChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastIndex = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const open = index !== null;
  const count = items.length;

  if (index !== null) lastIndex.current = index;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null || count === 0) return;
      onChange((index + dir + count) % count);
    },
    [index, count, onChange],
  );

  // Sync React state with the native dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      document.documentElement.style.overflow = "";
      onClose(lastIndex.current);
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  // Ensure scroll lock is released if unmounted while open
  useEffect(() => () => void (document.documentElement.style.overflow = ""), []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) go(dx < 0 ? 1 : -1);
  };

  const item = index !== null ? items[index] : null;
  const neighbours =
    index !== null && count > 1 ? [items[(index + 1) % count], items[(index - 1 + count) % count]] : [];

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-labelledby="lightbox-title"
      aria-describedby="lightbox-desc"
      onKeyDown={onKeyDown}
      onClick={(e) => {
        // Clicking the empty stage (not the image or controls) closes
        if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.stage !== undefined) {
          dialogRef.current?.close();
        }
      }}
    >
      {item && (
        <div className="flex h-full flex-col" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {/* Top bar */}
          <div className="container-x flex h-[72px] shrink-0 items-center justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver" aria-live="polite">
              <span className="text-pearl">{String(index! + 1).padStart(2, "0")}</span> /{" "}
              {String(count).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close image preview"
              autoFocus
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-pearl transition-colors hover:bg-pearl/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Stage */}
          <div data-stage className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
            <div key={item.id} className="relative h-full w-full animate-fade" style={{ animationDuration: "700ms" }}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 85vw, 100vw"
                quality={82}
                className="object-contain"
              />
            </div>
            {/* Preload neighbours */}
            <div aria-hidden="true" className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
              {neighbours.map((n) => (
                <Image key={n.id} src={n.src} alt="" fill sizes="(min-width: 768px) 85vw, 100vw" quality={82} />
              ))}
            </div>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-pearl/20 bg-ink/50 text-pearl backdrop-blur transition-colors hover:border-pearl hover:bg-ink/80 md:inline-flex lg:left-8"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-pearl/20 bg-ink/50 text-pearl backdrop-blur transition-colors hover:border-pearl hover:bg-ink/80 md:inline-flex lg:right-8"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Caption + mobile controls */}
          <div className="container-x flex shrink-0 items-center justify-between gap-4 py-5 md:py-7">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-mute">{item.category}</p>
              <h2 id="lightbox-title" className="mt-1 truncate font-semiwide text-base font-medium text-pearl md:text-lg">
                {item.title}
              </h2>
              <p id="lightbox-desc" className="sr-only">
                {item.alt}. Use the left and right arrow keys to browse, Escape to close.
              </p>
            </div>
            {count > 1 && (
              <div className="flex shrink-0 gap-2 md:hidden">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="inline-flex h-12 w-12 items-center justify-center border border-pearl/20 text-pearl active:bg-pearl/10"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="inline-flex h-12 w-12 items-center justify-center border border-pearl/20 text-pearl active:bg-pearl/10"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
