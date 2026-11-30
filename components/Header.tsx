"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/data";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("top");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Frosted bar once the hero starts scrolling away
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the section currently in the middle of the viewport
  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), "booking"];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, Esc to close, trap focus
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a, button") ?? []).filter(
        (el) => !el.hasAttribute("disabled"),
      );
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const els = [toggleRef.current!, ...focusables()];
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => window.innerWidth >= 1024 && close(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  // Close the menu first, then scroll once the body scroll-lock is released —
  // otherwise restoring overflow cancels the in-flight smooth scroll.
  const navigate = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    close(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const target = document.getElementById(id);
        if (!target) return;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        history.pushState(null, "", `#${id}`);
        // Move keyboard / screen-reader focus to the destination section
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? "border-b border-white/[0.06] bg-ink/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <a href="#top" aria-label="ARGENT Detailing Atelier — back to top" className="relative z-10 -m-2 p-2">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`group relative inline-flex h-11 items-center px-4 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                      isActive ? "text-pearl" : "text-silver hover:text-pearl"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-4 bottom-2 h-px origin-left bg-pearl transition-transform duration-500 ease-out-expo ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden h-11 items-center gap-2 px-3 font-mono text-[11px] uppercase tracking-[0.16em] text-silver transition-colors hover:text-pearl xl:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {site.phone}
          </a>
          <a
            href="#booking"
            className="group hidden h-11 items-center gap-2 bg-pearl px-5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-chrome sm:inline-flex"
          >
            Book a detail
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => (open ? close() : setOpen(true))}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-10 -mr-2 inline-flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-px w-6 bg-pearl transition-transform duration-500 ease-out-expo ${
                  open ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px bg-pearl transition-all duration-500 ease-out-expo ${
                  open ? "w-6 -translate-y-1.5 -rotate-45" : "w-4"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="fixed inset-0 top-[72px] h-[calc(100dvh-72px)] overflow-y-auto bg-ink lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col justify-between pb-10 pt-8">
          <ul className="space-y-1">
            {navLinks.map((link, i) => (
              <li
                key={link.id}
                className="animate-fade"
                style={{ animationDelay: `${80 + i * 60}ms` }}
              >
                <a
                  href={`#${link.id}`}
                  onClick={(e) => navigate(e, link.id)}
                  className="flex items-baseline gap-5 border-b border-line py-4"
                >
                  <span className="font-mono text-[11px] text-mute">0{i + 1}</span>
                  <span className="font-wide text-3xl font-medium uppercase tracking-tight text-pearl">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-4 animate-fade" style={{ animationDelay: "420ms" }}>
            <a
              href="#booking"
              onClick={(e) => navigate(e, "booking")}
              className="flex h-14 items-center justify-between bg-pearl px-6 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink"
            >
              Book a detail <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={site.phoneHref}
              className="flex h-14 items-center justify-between border border-line px-6 font-mono text-xs uppercase tracking-[0.2em] text-silver"
            >
              {site.phone} <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
