"use client";

import { ArrowUpRight } from "lucide-react";

export const SELECT_SERVICE_EVENT = "argent:select-service";

type Props = {
  serviceId: string;
  children: React.ReactNode;
  className?: string;
  label?: string;
};

/**
 * Jumps to the booking form and pre-selects the given service.
 * Works without JS too (falls back to a plain anchor with ?service= in the URL).
 */
export function BookServiceLink({ serviceId, children, className = "", label }: Props) {
  return (
    <a
      href={`?service=${serviceId}#booking`}
      aria-label={label}
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: serviceId }));
        const url = new URL(window.location.href);
        url.searchParams.set("service", serviceId);
        url.hash = "booking";
        history.replaceState(null, "", url);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("booking")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }}
      className={`group inline-flex items-center gap-2 ${className}`}
    >
      {children}
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
