type Props = { className?: string; compact?: boolean; /** unique gradient id when rendered more than once */ id?: string };

/** ARGENT wordmark — a faceted "A" monogram plus expanded lettering. */
export function Logo({ className = "", compact = false, id = "argent-mark" }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 shrink-0">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3f3f1" />
            <stop offset="0.5" stopColor="#8d9098" />
            <stop offset="1" stopColor="#d9dbdf" />
          </linearGradient>
        </defs>
        <path d="M16 2 30 30h-6.2L16 13.4 8.2 30H2L16 2Z" fill={`url(#${id})`} />
        <path d="M11.4 24h9.2l1.6 3.4H9.8L11.4 24Z" fill="#f3f3f1" opacity=".9" />
      </svg>
      {!compact && (
        <span className="font-wide text-[15px] font-semibold uppercase tracking-[0.32em] text-pearl">
          Argent
        </span>
      )}
    </span>
  );
}
