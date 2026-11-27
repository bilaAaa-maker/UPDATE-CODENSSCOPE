export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const cls = size === "lg" ? "text-4xl md:text-6xl" : "text-xl md:text-2xl";
  return (
    <span className={`inline-flex items-baseline font-display font-black tracking-tight text-navy ${cls}`} aria-label="NUSASCOPE">
      <span aria-hidden>NUSAS</span>
      <span aria-hidden className="text-brand-red">C</span>
      <span aria-hidden className="relative inline-flex items-center justify-center">
        <svg viewBox="0 0 40 40" className="h-[0.78em] w-[0.78em] translate-y-[0.04em]" aria-hidden>
          <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="6" />
          <circle cx="20" cy="20" r="5" className="fill-brand-red" />
          <path d="M20 2v6M20 32v6M2 20h6M32 20h6" stroke="currentColor" strokeWidth="3" />
        </svg>
      </span>
      <span aria-hidden>PE</span>
    </span>
  );
}
