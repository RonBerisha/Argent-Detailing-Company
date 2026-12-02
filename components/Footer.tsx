import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navLinks, site } from "@/lib/data";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink pt-20 md:pt-28">
      <div className="container-x">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo id="argent-mark-footer" />
            <ul className="mt-8 flex gap-2" aria-label="Social media">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="inline-flex h-11 w-11 items-center justify-center border border-line text-silver transition-colors hover:border-pearl hover:text-pearl"
                  >
                    <SocialIcon name={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Navigate</h2>
            <ul className="mt-5">
              {[...navLinks, { href: "/book", label: "Book" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-10 items-center text-silver transition-colors hover:text-pearl">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Studio</h2>
            <address className="mt-5 not-italic text-silver">
              <p className="leading-relaxed">
                {site.address.line1}
                <br />
                {site.address.postalCode} {site.address.city}, {site.address.countryName}
              </p>
              <p className="mt-3">
                <a href={site.phoneHref} className="inline-flex min-h-10 items-center transition-colors hover:text-pearl">
                  {site.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center break-all transition-colors hover:text-pearl">
                  {site.email}
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="pointer-events-none mt-20 select-none overflow-hidden md:mt-28">
        <p className="text-metal text-center font-wide text-[18.6vw] font-semibold uppercase leading-[0.78] tracking-[-0.06em]">
          Argent
        </p>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-5 font-mono text-[10px] uppercase tracking-[0.18em] text-mute sm:flex-row sm:items-center sm:justify-between">
          <p className="py-2">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex items-center justify-between gap-6">
            <p>
              Site by{" "}
              <a
                href="https://100studios.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center text-silver transition-colors hover:text-pearl"
              >
                100studios
              </a>
            </p>
            <a href="#main" className="inline-flex h-10 items-center gap-2 text-silver transition-colors hover:text-pearl">
              Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
