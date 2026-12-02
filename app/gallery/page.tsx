import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Recent paint correction, ceramic coating and detailing work from the ARGENT studio.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader index="02" label="Gallery" title="The" accent="work." />
      <Gallery />
    </>
  );
}
