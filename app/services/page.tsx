import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Packages } from "@/components/Packages";
import { Services } from "@/components/Services";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description: "Exterior and interior detailing, paint correction and ceramic coating in Prishtina, Kosovo. Transparent starting prices and fixed-price packages.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader index="01" label="Services" title="Four disciplines." accent="One standard." />
      <Services />
      <Packages />
    </>
  );
}
