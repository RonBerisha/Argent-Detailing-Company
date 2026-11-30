type Props = { index: string; children: React.ReactNode; className?: string };

/** Spec-sheet style section label: "02 — Services" */
export function SectionLabel({ index, children, className = "" }: Props) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-silver ${className}`}
    >
      <span className="text-pearl">{index}</span>
      <span aria-hidden="true" className="h-px w-8 bg-silver/50" />
      <span>{children}</span>
    </p>
  );
}
