export function EngineSparkVisual({ slug }: { slug: string }) {
  if (slug === "sequence-risk-calculator") {
    return (
      <svg viewBox="0 0 180 48" className="h-11 w-full" aria-hidden="true">
        <path d="M 4 36 Q 90 30, 174 8 L 174 42 Q 90 40, 4 36 Z" fill="rgba(15, 37, 55, 0.08)" />
        <path d="M 4 36 Q 90 30, 174 8" fill="none" stroke="#1B6B4A" strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="M 4 36 Q 90 34, 174 22" fill="none" stroke="#0F2537" strokeWidth="2" />
        <path d="M 4 36 Q 90 39, 174 42" fill="none" stroke="#B3261E" strokeWidth="1.5" />
      </svg>
    );
  }

  if (slug === "rsu-tax-calculator") {
    return (
      <svg viewBox="0 0 180 48" className="h-11 w-full" aria-hidden="true">
        <rect x="4" y="10" width="172" height="12" rx="3" fill="#FAF8F5" stroke="#E5E2DC" />
        <rect x="4" y="10" width="96" height="12" rx="3" fill="#9A7B3E" opacity="0.75" />
        <rect x="100" y="10" width="44" height="12" rx="2" fill="#B3261E" opacity="0.85" />
        <text x="4" y="38" fontSize="9" fill="#9A7B3E" fontFamily="monospace">22% Withheld</text>
        <text x="176" y="38" textAnchor="end" fontSize="9" fill="#B3261E" fontFamily="monospace">+Shortfall</text>
      </svg>
    );
  }

  if (slug === "rent-vs-buy-calculator") {
    return (
      <svg viewBox="0 0 180 48" className="h-11 w-full" aria-hidden="true">
        <path d="M 6 38 Q 95 28, 174 10" fill="none" stroke="#0F2537" strokeWidth="2" />
        <path d="M 6 32 Q 95 22, 174 16" fill="none" stroke="#1B6B4A" strokeWidth="1.8" strokeDasharray="3 2" />
        <circle cx="112" cy="21" r="3" fill="#9A7B3E" />
      </svg>
    );
  }

  if (slug === "paycheck-calculator") {
    return (
      <svg viewBox="0 0 180 48" className="h-11 w-full" aria-hidden="true">
        <rect x="4" y="14" width="106" height="16" rx="3" fill="#1B6B4A" opacity="0.85" />
        <rect x="112" y="14" width="24" height="16" rx="2" fill="#9A7B3E" opacity="0.85" />
        <rect x="138" y="14" width="38" height="16" rx="3" fill="#0F2537" opacity="0.85" />
        <text x="4" y="42" fontSize="8.5" fill="#767670" fontFamily="monospace">NET · 401k · TAX</text>
      </svg>
    );
  }

  if (slug === "fee-killer-calculator") {
    return (
      <svg viewBox="0 0 180 48" className="h-11 w-full" aria-hidden="true">
        <rect x="16" y="6" width="56" height="36" rx="4" fill="#1B6B4A" opacity="0.16" stroke="#1B6B4A" strokeWidth="1.3" />
        <rect x="108" y="18" width="56" height="24" rx="4" fill="#B3261E" opacity="0.14" stroke="#B3261E" strokeWidth="1.3" />
        <line x1="8" y1="42" x2="172" y2="42" stroke="#D5D0C7" strokeWidth="1" />
      </svg>
    );
  }

  if (slug === "kelly-criterion-calculator") {
    return (
      <svg viewBox="0 0 180 48" className="h-11 w-full" aria-hidden="true">
        <line x1="4" y1="36" x2="176" y2="36" stroke="#D5D0C7" strokeWidth="1" strokeDasharray="3 2" />
        <path d="M 8 36 Q 76 2, 168 44" fill="none" stroke="#0F2537" strokeWidth="2" />
        <circle cx="76" cy="18" r="3" fill="#1B6B4A" />
      </svg>
    );
  }

  // Fallback subtle bar motif for guides/chronicles
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden="true">
      <rect x="6" y="26" width="8" height="16" rx="2" fill="#9A7B3E" opacity="0.65" />
      <rect x="20" y="16" width="8" height="26" rx="2" fill="#0F2537" opacity="0.8" />
      <rect x="34" y="8" width="8" height="34" rx="2" fill="#1B6B4A" opacity="0.85" />
    </svg>
  );
}
