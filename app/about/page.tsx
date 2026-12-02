import type { Metadata } from "next";
import { About } from "@/components/About";
import { PageHeader } from "@/components/PageHeader";
import { Statement } from "@/components/Statement";

export const metadata: Metadata = {
  title: "About",
  description: "A private, single-car detailing studio in Los Angeles since 2014.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader index="03" label="About" title="No" accent="shortcuts.">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver">Since 2014</p>
      </PageHeader>
      <About />
      <Statement />
    </>
  );
}
