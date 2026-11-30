"use client";

import { useEffect, useState } from "react";
import { hours, site } from "@/lib/data";

function nowInStudio() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: site.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, time: `${get("hour")}:${get("minute")}` };
}

/** Live "Open now / Closed" indicator computed in the studio's timezone. */
export function OpenStatus() {
  const [state, setState] = useState<{ open: boolean; text: string; today: number } | null>(null);

  useEffect(() => {
    const compute = () => {
      const { day, time } = nowInStudio();
      const today = hours.find((h) => h.day === day);
      if (today?.open && time >= today.open && time < today.close!) {
        setState({ open: true, text: `Open now · until ${today.close}`, today: day });
        return;
      }
      // find next opening
      for (let i = 0; i < 7; i++) {
        const d = (day + i) % 7;
        const h = hours.find((x) => x.day === d);
        if (!h?.open) continue;
        if (i === 0 && time >= h.open) continue;
        const when = i === 0 ? "today" : i === 1 ? "tomorrow" : h.label;
        setState({ open: false, text: `Closed · opens ${when} ${h.open}`, today: day });
        return;
      }
    };
    compute();
    const t = window.setInterval(compute, 60_000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <>
      <p className="inline-flex min-h-6 items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-silver" aria-live="polite">
        {state && (
          <>
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {state.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${state.open ? "bg-success" : "bg-mute"}`} />
            </span>
            {state.text}
          </>
        )}
      </p>
      <TodayHighlighter today={state?.today} />
    </>
  );
}

/** Marks today's row in the hours table (rows carry data-day attributes). */
function TodayHighlighter({ today }: { today?: number }) {
  useEffect(() => {
    if (today === undefined) return;
    const row = document.querySelector<HTMLElement>(`[data-hours-day="${today}"]`);
    row?.setAttribute("data-today", "true");
    return () => row?.removeAttribute("data-today");
  }, [today]);
  return null;
}
