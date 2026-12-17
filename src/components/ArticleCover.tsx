import { DiagramType } from "@/data/compendium";

interface ArticleCoverProps {
  type: DiagramType;
  level: 1 | 2 | 3 | 4;
  compact?: boolean;
}

const LEVEL_THEME: Record<
  1 | 2 | 3 | 4,
  { label: string; bg: string; grid: string; accent: string }
> = {
  1: {
    label: "LEVEL 01 · FOUNDATION",
    bg: "#F8FAF9",
    grid: "#E2EAE5",
    accent: "#1B6B4A",
  },
  2: {
    label: "LEVEL 02 · US SYSTEM",
    bg: "#FAF8F3",
    grid: "#E8E2D5",
    accent: "#9A7B3E",
  },
  3: {
    label: "LEVEL 03 · WEALTH",
    bg: "#F7F9FB",
    grid: "#DFE6EE",
    accent: "#0F2537",
  },
  4: {
    label: "LEVEL 04 · MASTERY",
    bg: "#FBF8F8",
    grid: "#ECE2E2",
    accent: "#0F2537",
  },
};

export function ArticleCover({ type, level, compact = false }: ArticleCoverProps) {
  const theme = LEVEL_THEME[level];

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-hairline ${
        compact ? "h-28" : "h-44 sm:h-52"
      }`}
      style={{ backgroundColor: theme.bg }}
    >
      <svg
        viewBox="0 0 800 220"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${type}-${level}-${compact ? "c" : "f"}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke={theme.grid}
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        <rect width="800" height="220" fill={theme.bg} />
        <rect
          width="800"
          height="220"
          fill={`url(#grid-${type}-${level}-${compact ? "c" : "f"})`}
          opacity="0.85"
        />

        {type === "compounding" && (
          <g>
            <path d="M 60 190 Q 400 178, 740 30 L 740 190 Z" fill="rgba(27, 107, 74, 0.08)" />
            <path d="M 60 190 Q 400 178, 740 30" fill="none" stroke="#1B6B4A" strokeWidth="3" />
            <path d="M 60 190 L 740 135" fill="none" stroke="#9A7B3E" strokeWidth="1.8" strokeDasharray="6 5" />
            <circle cx="740" cy="30" r="6" fill="#0F2537" />
          </g>
        )}

        {type === "index-fee-drag" && (
          <g>
            <rect x="130" y="34" width="220" height="150" rx="8" fill="rgba(27, 107, 74, 0.12)" stroke="#1B6B4A" strokeWidth="1.8" />
            <rect x="450" y="92" width="220" height="92" rx="8" fill="rgba(179, 38, 30, 0.10)" stroke="#B3261E" strokeWidth="1.8" />
            <line x1="80" y1="184" x2="720" y2="184" stroke="#D5D0C7" strokeWidth="1.5" />
          </g>
        )}

        {type === "drawdown" && (
          <g>
            <line x1="70" y1="185" x2="730" y2="185" stroke="#D5D0C7" strokeWidth="1.5" />
            {[
              { x: 130, l: 28, g: 32 },
              { x: 280, l: 55, g: 75 },
              { x: 430, l: 90, g: 138 },
              { x: 580, l: 118, g: 156 },
            ].map((b) => (
              <g key={b.x}>
                <rect x={b.x} y={185 - b.l} width="36" height={b.l} rx="4" fill="#B3261E" opacity="0.22" stroke="#B3261E" strokeWidth="1.4" />
                <rect x={b.x + 44} y={185 - b.g} width="36" height={b.g} rx="4" fill="#0F2537" opacity="0.16" stroke="#0F2537" strokeWidth="1.4" />
              </g>
            ))}
          </g>
        )}

        {type === "asymmetry" && (
          <g>
            <line x1="60" y1="138" x2="740" y2="138" stroke="#D5D0C7" strokeWidth="1.5" />
            <rect x="130" y="138" width="52" height="36" rx="4" fill="#B3261E" opacity="0.22" stroke="#B3261E" strokeWidth="1.5" />
            <rect x="240" y="138" width="52" height="36" rx="4" fill="#B3261E" opacity="0.22" stroke="#B3261E" strokeWidth="1.5" />
            <rect x="350" y="34" width="52" height="104" rx="4" fill="#1B6B4A" opacity="0.22" stroke="#1B6B4A" strokeWidth="1.5" />
            <rect x="460" y="138" width="52" height="36" rx="4" fill="#B3261E" opacity="0.22" stroke="#B3261E" strokeWidth="1.5" />
            <rect x="570" y="28" width="52" height="110" rx="4" fill="#1B6B4A" opacity="0.22" stroke="#1B6B4A" strokeWidth="1.5" />
          </g>
        )}

        {type === "options-payoff" && (
          <g>
            <line x1="60" y1="140" x2="740" y2="140" stroke="#D5D0C7" strokeWidth="1.5" />
            <path d="M 80 172 L 380 172 L 710 32" fill="none" stroke="#0F2537" strokeWidth="3" />
            <circle cx="380" cy="172" r="6" fill="#9A7B3E" />
            <circle cx="434" cy="140" r="6" fill="#1B6B4A" />
          </g>
        )}

        {type === "candlestick-anatomy" && (
          <g>
            {[
              { x: 140, y: 120, h: 46, up: true },
              { x: 220, y: 95, h: 52, up: true },
              { x: 300, y: 110, h: 36, up: false },
              { x: 380, y: 78, h: 58, up: true },
              { x: 460, y: 55, h: 48, up: true },
              { x: 540, y: 70, h: 38, up: false },
              { x: 620, y: 40, h: 54, up: true },
            ].map((c, idx) => (
              <g key={idx}>
                <line x1={c.x + 12} y1={c.y - 22} x2={c.x + 12} y2={c.y + c.h + 22} stroke={c.up ? "#1B6B4A" : "#B3261E"} strokeWidth="2" />
                <rect x={c.x} y={c.y} width="24" height={c.h} rx="2" fill={c.up ? "#1B6B4A" : "#B3261E"} opacity="0.85" />
              </g>
            ))}
          </g>
        )}

        {(type === "order-execution" || type === "systematic-edge") && (
          <g>
            <line x1="70" y1="110" x2="730" y2="110" stroke="#0F2537" strokeWidth="1.5" strokeDasharray="5 4" />
            <rect x="110" y="38" width="170" height="44" rx="6" fill="#FFFFFF" stroke="#1B6B4A" strokeWidth="1.6" />
            <rect x="315" y="138" width="170" height="44" rx="6" fill="#FFFFFF" stroke="#B3261E" strokeWidth="1.6" />
            <rect x="520" y="38" width="170" height="44" rx="6" fill="#FFFFFF" stroke="#9A7B3E" strokeWidth="1.6" />
          </g>
        )}

        {(type === "w2-anatomy" || type === "tax-form-1099b") && (
          <g>
            <rect x="110" y="30" width="270" height="72" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.6" />
            <rect x="420" y="30" width="270" height="72" rx="6" fill="#FFFFFF" stroke="#1B6B4A" strokeWidth="1.6" />
            <rect x="110" y="120" width="580" height="68" rx="6" fill="#FFFFFF" stroke="#9A7B3E" strokeWidth="1.6" />
          </g>
        )}

        {type === "loan-estimate-junk-fees" && (
          <g>
            <rect x="95" y="32" width="180" height="156" rx="6" fill="#FFFFFF" stroke="#B3261E" strokeWidth="1.6" />
            <rect x="310" y="32" width="180" height="156" rx="6" fill="#FFFFFF" stroke="#9A7B3E" strokeWidth="1.6" />
            <rect x="525" y="32" width="180" height="156" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.6" />
          </g>
        )}

        {(type === "capital-ladder" || type === "credit-yield-risk") && (
          <g>
            <rect x="90" y="135" width="120" height="55" rx="6" fill="#9A7B3E" opacity="0.16" stroke="#9A7B3E" strokeWidth="1.5" />
            <rect x="240" y="105" width="120" height="85" rx="6" fill="#0F2537" opacity="0.12" stroke="#0F2537" strokeWidth="1.5" />
            <rect x="390" y="72" width="120" height="118" rx="6" fill="#1B6B4A" opacity="0.14" stroke="#1B6B4A" strokeWidth="1.5" />
            <rect x="540" y="38" width="120" height="152" rx="6" fill="#0F2537" opacity="0.18" stroke="#0F2537" strokeWidth="1.5" />
          </g>
        )}

        {(type === "margin" || type === "gold-hedge") && (
          <g>
            <rect x="110" y="42" width="580" height="44" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.6" />
            <rect x="110" y="114" width="380" height="44" rx="6" fill="rgba(27, 107, 74, 0.14)" stroke="#1B6B4A" strokeWidth="1.6" />
            <rect x="504" y="114" width="186" height="44" rx="6" fill="rgba(154, 123, 62, 0.16)" stroke="#9A7B3E" strokeDasharray="5 4" strokeWidth="1.6" />
          </g>
        )}
      </svg>

      <span
        className="absolute left-3 top-3 rounded-md border border-hairline bg-paper/95 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider"
        style={{ color: theme.accent }}
      >
        {theme.label}
      </span>
    </div>
  );
}
