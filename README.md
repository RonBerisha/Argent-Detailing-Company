# ARGENT — Detailing Atelier

A premium automotive detailing website built by **100studios** as a portfolio demonstration.
ARGENT is a fictional business; all names, prices, contact details and reviews are sample data.

## Stack

- **Next.js 16** (App Router, TypeScript), statically prerendered home page
- **Tailwind CSS v4** (theme tokens in `app/globals.css`)
- **lucide-react** icons
- `next/font` for Archivo (expanded width), Instrument Serif and JetBrains Mono
- No database, no auth, no UI or animation libraries

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Project structure

```
app/
  layout.tsx          fonts, SEO metadata, Open Graph, JSON-LD (schema.org AutoWash)
  page.tsx            section composition
  api/booking/        POST endpoint: server-side validation, honeypot, optional webhook
  sitemap.ts, robots.ts, icon.svg, not-found.tsx
components/           Header, Hero, Services, Packages, Gallery + Lightbox, About,
                      Booking + BookingForm, Contact (+ live OpenStatus), Footer
lib/
  data.ts             all business content: services, prices, packages, gallery, hours
  booking.ts          validation shared by the client form and the API route
  image-loader.ts     next/image loader (Unsplash/imgix resize + AVIF/WebP)
```

## Adapting for a real client

1. **Content:** edit `lib/data.ts` (name, phone, email, address, hours, services, prices, gallery, socials).
2. **Photos:** swap the Unsplash IDs for the client's own photography. For local files, drop them into
   `public/` and reference them as `/photo.jpg`. The loader passes local paths straight through.
3. **Booking delivery:** set `BOOKING_WEBHOOK_URL` (see `.env.example`) to forward each validated inquiry
   as JSON to Zapier, Make, Slack, a CRM or an email service. If it isn't set, inquiries are validated,
   acknowledged with a reference number and written to the server logs (Vercel → Logs).
4. **Domain:** set `NEXT_PUBLIC_SITE_URL` so canonical URLs, the sitemap and Open Graph tags are correct.

## Features

- Sticky header that turns frosted on scroll, scroll-spy active link, accessible full-screen mobile menu
  (focus trap, Esc, scroll lock)
- Cinematic hero with masked line reveals
- Services index with a sticky crossfading image (desktop) and a "Book this service" link that pre-selects
  the service in the booking form (also works as a shareable `?service=` link)
- Gallery with category filters and a native `<dialog>` lightbox (keyboard arrows, Esc, swipe, backdrop
  click, focus return, neighbour preloading)
- Booking form with inline validation on blur, plus Sunday, past-date and 6-month limits computed in the
  studio's timezone; success state with reference, error state with retry, honeypot spam check
- Live "Open now / Closed" indicator and today's row highlighted in the hours table
- Respects `prefers-reduced-motion`; content stays visible without JavaScript

## Deploying to Vercel

Import the repository in Vercel. No configuration is needed: the framework is auto-detected.
Optionally add the environment variables from `.env.example`.

Photography: [Unsplash](https://unsplash.com) (Unsplash License). Hero video: [Pexels #6157780](https://www.pexels.com/video/black-shiny-car-6157780/) (Pexels License), set in `lib/data.ts` → `heroVideo`.
