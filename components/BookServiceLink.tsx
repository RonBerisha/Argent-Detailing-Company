import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/** Kept for the booking form's listener (in-page pre-selection). */
export const SELECT_SERVICE_EVENT = "argent:select-service";

type Props = {
  serviceId: string;
  children: React.ReactNode;
  className?: string;
  label?: string;
};

/** Links to the booking page with the service pre-selected. */
export function BookServiceLink({ serviceId, children, className = "", label }: Props) {
  return (
    <Link href={`/book?service=${serviceId}`} aria-label={label} className={`group inline-flex items-center gap-2 ${className}`}>
      {children}
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}
