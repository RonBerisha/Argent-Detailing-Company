import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { hours, site } from "@/lib/data";
import { SocialIcon } from "./SocialIcon";

const fmt = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hr = h % 12 || 12;
  return m ? `${hr}:${String(m).padStart(2, "0")}${suffix}` : `${hr}${suffix}`;
};

export function Contact() {
  const addressText = `${site.address.line1}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`;
  const embed = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=14&output=embed`;

  return (
    <section aria-label="Contact details" className="relative bg-ink pb-24 md:pb-36">
      <div className="container-x">
        <div className="grid gap-px bg-line lg:grid-cols-12">
          {/* Details */}
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-7">
            <div className="bg-ink p-7 md:p-10" data-reveal>
              <MapPin className="h-5 w-5 text-silver" strokeWidth={1.4} aria-hidden="true" />
              <h2 className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Location</h2>
              <address className="mt-3 not-italic leading-relaxed text-pearl">
                {site.address.line1}
                <br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </address>
              <a
                href={directions}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-pearl underline decoration-pearl/30 underline-offset-[6px] transition-colors hover:decoration-pearl"
              >
                Get directions
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </div>

            <div className="bg-ink p-7 md:p-10" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
              <Phone className="h-5 w-5 text-silver" strokeWidth={1.4} aria-hidden="true" />
              <h2 className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Talk to us</h2>
              <ul className="mt-3 space-y-1">
                <li>
                  <a href={site.phoneHref} className="inline-flex min-h-11 items-center text-lg text-pearl transition-colors hover:text-chrome">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex min-h-11 items-center gap-2 break-all text-pearl transition-colors hover:text-chrome"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
              </ul>
                          </div>

            <div className="bg-ink p-7 md:p-10" data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
              <Clock className="h-5 w-5 text-silver" strokeWidth={1.4} aria-hidden="true" />
              <h2 className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Opening hours</h2>
              <table className="mt-3 w-full text-sm">
                <caption className="sr-only">Studio opening hours (Pacific Time)</caption>
                <tbody>
                  {hours.map((h) => (
                    <tr
                      key={h.day}
                      data-hours-day={h.day}
                      className="border-b border-line/60 text-silver last:border-0 data-[today=true]:text-pearl"
                    >
                      <th scope="row" className="py-2 text-left font-normal">
                        {h.label}
                      </th>
                      <td className="py-2 text-right font-mono text-xs tracking-wide">
                        {h.open ? `${fmt(h.open)} – ${fmt(h.close!)}` : "Closed"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-ink p-7 md:p-10" data-reveal style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Follow the work</h2>
              <ul className="mt-5">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-12 items-center justify-between gap-4 border-b border-line/60 text-silver transition-colors hover:text-pearl"
                    >
                      <span className="inline-flex items-center gap-3">
                        <SocialIcon name={s.label} />
                        <span className="text-pearl">{s.label}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] tracking-wide">
                        {s.handle}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Map */}
          <div className="relative min-h-[360px] bg-graphite lg:col-span-5" data-reveal>
            <iframe
              title={`Map showing ${addressText}`}
              src={embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.9)_brightness(0.95)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
