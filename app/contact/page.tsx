import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { OpenStatus } from "@/components/OpenStatus";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit the ARGENT studio in the Arts District, Los Angeles. Hours, phone, email and directions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader index="04" label="Contact" title="Visit the" accent="studio.">
        <OpenStatus />
      </PageHeader>
      <Contact />
    </>
  );
}
