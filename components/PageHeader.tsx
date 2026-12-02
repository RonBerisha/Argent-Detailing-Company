import { SectionLabel } from "./SectionLabel";

type Props = {
  index: string;
  label: string;
  title: string;
  accent: string;
  children?: React.ReactNode;
};

/** Minimal page opener: label, two-line h1, optional right-hand slot. */
export function PageHeader({ index, label, title, accent, children }: Props) {
  return (
    <header className="container-x pb-14 pt-36 md:pb-20 md:pt-48">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="animate-fade" style={{ animationDelay: "80ms" }}>
            <SectionLabel index={index}>{label}</SectionLabel>
          </div>
          <h1 className="mt-6 font-wide text-[clamp(2.6rem,8vw,7.5rem)] font-medium uppercase leading-[0.9] tracking-[-0.04em]">
            <span className="line-mask">
              <span className="block animate-rise" style={{ animationDelay: "140ms" }}>
                {title}
              </span>
            </span>
            <span className="line-mask">
              <span
                className="block animate-rise font-serif text-[1.08em] font-normal normal-case italic tracking-[-0.01em] text-metal"
                style={{ animationDelay: "240ms" }}
              >
                {accent}
              </span>
            </span>
          </h1>
        </div>
        {children && (
          <div className="animate-fade md:pb-3" style={{ animationDelay: "400ms" }}>
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
