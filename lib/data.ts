/**
 * Local sample data for ARGENT Detailing Atelier (fictional business).
 * Replace these values when adapting the site for a real client.
 */

export const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

/** All prices are in euros. */
export const currency = "EUR";
const eur = new Intl.NumberFormat("en-IE", { style: "currency", currency, maximumFractionDigits: 0 });
/** e.g. 1190 -> "€1,190" */
export const formatPrice = (n: number) => eur.format(n);

export const site = {
  name: "ARGENT",
  legalName: "ARGENT Detailing Atelier",
  tagline: "Detailing Atelier",
  description:
    "ARGENT is a private, appointment-only detailing atelier in Prishtina, Kosovo, specialising in paint correction, ceramic coating and concours-level interior and exterior detailing.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://argent-detailing.vercel.app",
  // Placeholder number — replace with the client's real line.
  phone: "+383 44 555 014",
  phoneHref: "tel:+38344555014",
  email: "concierge@argent-atelier.com",
  address: {
    line1: "Studio 04, Arbëria",
    city: "Prishtina",
    postalCode: "10000",
    country: "XK",
    countryName: "Kosovo",
  },
  mapQuery: "Arbëria, Prishtina, Kosovo",
  founded: 2014,
  // Kosovo runs on Central European Time (IANA has no separate Prishtina zone)
  timezone: "Europe/Belgrade",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/", handle: "@argent.atelier" },
    { label: "YouTube", href: "https://www.youtube.com/", handle: "ARGENT Atelier" },
    { label: "TikTok", href: "https://www.tiktok.com/", handle: "@argentatelier" },
    { label: "Facebook", href: "https://www.facebook.com/", handle: "ARGENT Detailing" },
  ],
} as const;

/** day: 0 = Sunday … 6 = Saturday. Times are 24h in the studio's timezone. */
export const hours = [
  { day: 1, label: "Monday", open: "08:00", close: "18:00" },
  { day: 2, label: "Tuesday", open: "08:00", close: "18:00" },
  { day: 3, label: "Wednesday", open: "08:00", close: "18:00" },
  { day: 4, label: "Thursday", open: "08:00", close: "18:00" },
  { day: 5, label: "Friday", open: "08:00", close: "18:00" },
  { day: 6, label: "Saturday", open: "09:00", close: "16:00" },
  { day: 0, label: "Sunday", open: null, close: null },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type Service = {
  id: string;
  index: string;
  name: string;
  short: string;
  description: string;
  priceFrom: number;
  duration: string;
  includes: string[];
  image: { src: string; alt: string };
};

export const services: Service[] = [
  {
    id: "exterior",
    index: "01",
    name: "Exterior Detailing",
    short: "Decontaminated, refined, sealed.",
    description:
      "A meticulous hand wash and full decontamination that lifts bonded iron, tar and fallout before the paint is refined and sealed. Gloss you can feel.",
    priceFrom: 189,
    duration: "4–5 hours",
    includes: [
      "Snow foam & two-bucket wash",
      "Iron, tar & clay decon",
      "6-month sealant",
    ],
    image: {
      src: unsplash("1761312834150-4beefff097a7"),
      alt: "Black Mercedes-Benz covered in thick snow foam during a hand wash",
    },
  },
  {
    id: "interior",
    index: "02",
    name: "Interior Detailing",
    short: "Every stitch, seam and vent.",
    description:
      "Steam, extraction and hand-finished leather care return the cabin to its factory scent and feel — without the greasy dressings or residue.",
    priceFrom: 229,
    duration: "5–6 hours",
    includes: [
      "Steam sanitisation",
      "Hot-water extraction",
      "Leather cleanse & condition",
    ],
    image: {
      src: unsplash("1605437241278-c1806d14a4d9"),
      alt: "Black quilted leather interior of a luxury car",
    },
  },
  {
    id: "ceramic",
    index: "03",
    name: "Ceramic Coating",
    short: "Years of protection, measured in gloss.",
    description:
      "A professional-grade 9H ceramic layer bonded to paint, wheels and glass. Hydrophobic, chemical-resistant and backed by a written warranty.",
    priceFrom: 890,
    duration: "2–3 days",
    includes: [
      "9H on paint, wheels & glass",
      "Infrared cured",
      "Up to 5-year warranty",
    ],
    image: {
      src: unsplash("1550565076-b2371ea1a324"),
      alt: "Water beading tightly on the coated black paint of a car door",
    },
  },
  {
    id: "correction",
    index: "04",
    name: "Paint Correction",
    short: "Swirls out. Depth in.",
    description:
      "Paint is measured panel by panel, then machine-polished in stages to remove swirls, holograms and light scratches — restoring true clarity.",
    priceFrom: 490,
    duration: "1–3 days",
    includes: [
      "Paint-depth gauged",
      "Multi-stage machine polish",
      "Up to 95% defect removal",
    ],
    image: {
      src: unsplash("1620584898989-d39f7f9ed1b7"),
      alt: "Rotary polisher refining the paint of a dark car in motion",
    },
  },
];

export type Package = {
  id: string;
  name: string;
  price: number;
  tagline: string;
  duration: string;
  featured?: boolean;
  features: string[];
};

export const packages: Package[] = [
  {
    id: "signature",
    name: "Signature",
    price: 369,
    tagline: "The full reset.",
    duration: "1 day",
    features: [
      "Full exterior detail",
      "Full interior detail",
      "6-month sealant",
    ],
  },
  {
    id: "atelier",
    name: "Atelier",
    price: 1190,
    tagline: "The transformation.",
    duration: "2–3 days",
    featured: true,
    features: [
      "Everything in Signature",
      "One-stage correction",
      "2-year ceramic coating",
    ],
  },
  {
    id: "concours",
    name: "Concours",
    price: 2490,
    tagline: "No compromise.",
    duration: "4–5 days",
    features: [
      "Multi-stage correction",
      "7-year ceramic coating",
      "Enclosed transport",
    ],
  },
];

/** Options for the booking form's service select. */
export const bookingOptions = [
  ...services.map((s) => ({ value: s.id, label: `${s.name} — from ${formatPrice(s.priceFrom)}` })),
  ...packages.map((p) => ({ value: p.id, label: `${p.name} Package — ${formatPrice(p.price)}` })),
  { value: "consultation", label: "Not sure yet — advise me" },
] as const;

export const bookingValues = bookingOptions.map((o) => o.value) as string[];

export type GalleryCategory = "Exterior" | "Interior" | "Ceramic" | "Correction";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: GalleryCategory;
  /** Tailwind grid-span classes for the editorial grid at md+ */
  span: string;
};

export const gallery: GalleryItem[] = [
  {
    id: "g1",
    src: unsplash("1617814086906-d847a8bc6fca"),
    alt: "Two matte black sports cars parked on a harbour quay",
    title: "Matte pair, satin-safe coating",
    category: "Ceramic",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: "g2",
    src: unsplash("1633014041037-f5446fb4ce99"),
    alt: "Grey BMW covered in white snow foam during a pre-wash",
    title: "Pre-wash snow foam stage",
    category: "Exterior",
    span: "",
  },
  {
    id: "g3",
    src: unsplash("1661336878257-1c51b5af959a"),
    alt: "Close-up of a leather steering wheel and dashboard",
    title: "Leather wheel, matte restored",
    category: "Interior",
    span: "",
  },
  {
    id: "g4",
    src: unsplash("1632823469901-5d2cfff5ba50"),
    alt: "Detailer machine-polishing a car panel with an orbital polisher",
    title: "Stage-two refinement",
    category: "Correction",
    span: "md:row-span-2",
  },
  {
    id: "g5",
    src: unsplash("1780586585338-c56fe47b49f4"),
    alt: "Water droplets beading on a metallic grey car hood",
    title: "Hydrophobic behaviour, day one",
    category: "Ceramic",
    span: "",
  },
  {
    id: "g6",
    src: unsplash("1708805282683-50a060eba80f"),
    alt: "Gloved hand cleaning a car tyre and wheel with a detailing brush",
    title: "Wheel & tyre deep clean",
    category: "Exterior",
    span: "",
  },
  {
    id: "g7",
    src: unsplash("1708805282706-f44730b7e527"),
    alt: "Detailer hand-finishing the mirror-like black paint of a car",
    title: "Mirror finish, final wipe",
    category: "Correction",
    span: "md:col-span-2",
  },
  {
    id: "g8",
    src: unsplash("1771491237218-cbd4a707497e"),
    alt: "Detailer cleaning the dashboard of a classic car with a soft brush",
    title: "Classic dash, brush-detailed",
    category: "Interior",
    span: "",
  },
  {
    id: "g9",
    src: unsplash("1518306727298-4c17e1bf6942"),
    alt: "Silver car with headlights on, photographed at night",
    title: "Silver, sealed for winter",
    category: "Ceramic",
    span: "",
  },
  {
    id: "g10",
    src: unsplash("1520340356584-f9917d1eea6f"),
    alt: "Black and white image of a sports car rear covered in foam",
    title: "Contact-free foam bath",
    category: "Exterior",
    span: "md:col-span-2",
  },
  {
    id: "g11",
    src: unsplash("1780558852670-3f49298ecc1f"),
    alt: "Person polishing a car hood with a dual-action buffer",
    title: "Swirl removal in progress",
    category: "Correction",
    span: "md:col-span-2",
  },
  {
    id: "g12",
    src: unsplash("1741088088676-45ea7f7aafbc"),
    alt: "Luxurious classic car interior with tan leather and wood accents",
    title: "Heritage cabin, revived",
    category: "Interior",
    span: "md:col-span-2",
  },
];

export const galleryCategories: ("All" | GalleryCategory)[] = ["All", "Exterior", "Interior", "Ceramic", "Correction"];

export const stats = [
  { value: "12", label: "Years in the studio" },
  { value: "3,400+", label: "Vehicles perfected" },
  { value: "4.9", label: "Average client rating" },
  { value: "7 yr", label: "Longest coating warranty" },
];

export const benefits = [
  {
    icon: "ShieldCheck",
    title: "Protects value",
    body: "Coated paint resists UV, etching and marring.",
  },
  {
    icon: "ScanSearch",
    title: "Measured, not guessed",
    body: "Every panel gauged before a polisher touches it.",
  },
  {
    icon: "Warehouse",
    title: "One car at a time",
    body: "Private, climate-controlled, dust-filtered studio.",
  },
  {
    icon: "KeyRound",
    title: "Concierge service",
    body: "Enclosed collection, progress photos, full handover.",
  },
] as const;

export const processSteps = [
  { step: "01", title: "Consult", body: "We discuss how you use the car and what you want from it." },
  { step: "02", title: "Inspect", body: "Paint depth, defects and interior condition are documented." },
  { step: "03", title: "Perfect", body: "Washing, correction and detailing in our private studio." },
  { step: "04", title: "Protect", body: "Sealants or ceramic layers cured under infrared." },
  { step: "05", title: "Handover", body: "A walk-through under studio light, plus aftercare guide." },
];

/**
 * Hero background video (Pexels #6157780, Pexels License). Set to null to use the still photo.
 * While null (or for visitors who prefer reduced motion) the hero shows the still photo.
 */
export const heroVideo: { src: string; type: string } | null = { src: "/hero.mp4", type: "video/mp4" };
