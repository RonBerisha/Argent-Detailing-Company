import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { currency, hours, services, site, unsplash } from "@/lib/data";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = "ARGENT — Paint Correction, Ceramic Coating & Detailing in Prishtina";
const description =
  "Private, appointment-only detailing atelier in Prishtina, Kosovo. Paint correction, 9H ceramic coating and concours-level interior and exterior detailing. Book online.";
const ogImage = `${unsplash("1645400379459-f6fd3d963fd4")}?w=1200&h=630&fit=crop&q=75&auto=format`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — ARGENT Detailing Atelier" },
  description,
  applicationName: site.legalName,
  keywords: [
    "car detailing Prishtina",
    "auto detailing Kosovo",
    "detailing Prishtinë",
    "ceramic coating",
    "paint correction",
    "interior detailing",
    "luxury car detailing",
    "auto detailing studio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: site.legalName,
    title,
    description,
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Black sports car in a dark studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#09090a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const dayCodes = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  name: site.legalName,
  description: site.description,
  url: site.url,
  telephone: "+383-44-555-014",
  email: site.email,
  image: ogImage,
  priceRange: "€€€",
  foundingDate: String(site.founded),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  openingHours: hours.filter((h) => h.open).map((h) => `${dayCodes[h.day]} ${h.open}-${h.close}`),
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.name, description: s.description },
    priceSpecification: { "@type": "PriceSpecification", minPrice: s.priceFrom, priceCurrency: currency },
  })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`no-js ${archivo.variable} ${instrument.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          // Removes the no-js class before paint so scroll-reveal content is only hidden when JS runs.
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }}
        />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-pearl focus:px-4 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
