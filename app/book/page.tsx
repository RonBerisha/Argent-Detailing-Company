import type { Metadata } from "next";
import { Booking } from "@/components/Booking";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Book a Detail",
  description: "Request a detailing, paint correction or ceramic coating appointment. Fixed quote within two business hours.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <PageHeader index="05" label="Book" title="Reserve" accent="your detail." />
      <Booking />
    </>
  );
}
