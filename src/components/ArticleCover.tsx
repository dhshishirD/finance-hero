import { DiagramType } from "@/data/compendium";

interface ArticleCoverProps {
  type: DiagramType;
  level: 1 | 2 | 3 | 4;
  compact?: boolean;
}

const LEVEL_LABEL: Record<1 | 2 | 3 | 4, string> = {
  1: "LEVEL 01 · FOUNDATION",
  2: "LEVEL 02 · US SYSTEM",
  3: "LEVEL 03 · WEALTH",
  4: "LEVEL 04 · MASTERY",
};

export function ArticleCover({ type, level, compact = false }: ArticleCoverProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-hairline bg-alabaster ${
        compact ? "h-28" : "h-44 sm:h-52"
      }`}
    >
      <svg
        viewBox="0 0 800 220"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${type}-${compact ? "c" : "f"}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#E5E2DC"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>

        <rect width="800" height="220" fill="#FAF8F5" />
        <rect
          width="800"
          height="220"
          fill={`url(#grid-${type}-${compact ? "c" : "f"})`}
          opacity="0.7"
        />

        {/* Bespoke Geometric Motif by Topic */}
        {(type === "compounding" || type === "index-fee-drag") && (
          <g>
            <path
              d="M 60 190 Q 380 175, 740 32 L 740 190 Z"
              fill="rgba(15, 37, 55, 0.06)"
            />
            <path
              d="M 60 190 Q 380 175, 740 32"
              fill="none"
              stroke="#0F2537"
              strokeWidth="3"
            />
            <path
              d="M 60 190 Q 420 182, 740 95"
              fill="none"
              stroke="#9A7B3E"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
            <circle cx="740" cy="32" r="6" fill="#1B6B4A" />
          </g>
        )}

        {(type === "drawdown" || type === "asymmetry" || type === "options-payoff") && (
          <g>
            <line x1="60" y1="145" x2="740" y2="145" stroke="#D5D0C7" strokeWidth="1.5" />
            <rect x="120" y="145" width="44" height="42" rx="4" fill="#B3261E" opacity="0.22" stroke="#B3261E" strokeWidth="1.5" />
            <rect x="210" y="85" width="44" height="60" rx="4" fill="#1B6B4A" opacity="0.2" stroke="#1B6B4A" strokeWidth="1.5" />
            <rect x="300" y="145" width="44" height="36" rx="4" fill="#B3261E" opacity="0.22" stroke="#B3261E" strokeWidth="1.5" />
            <rect x="390" y="42" width="44" height="103" rx="4" fill="#1B6B4A" opacity="0.24" stroke="#1B6B4A" strokeWidth="1.5" />
            <path d="M 480 145 L 590 145 L 720 40" fill="none" stroke="#0F2537" strokeWidth="2.8" />
          </g>
        )}

        {(type === "candlestick-anatomy" || type === "order-execution" || type === "systematic-edge") && (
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
                <line
                  x1={c.x + 12}
                  y1={c.y - 22}
                  x2={c.x + 12}
                  y2={c.y + c.h + 22}
                  stroke={c.up ? "#1B6B4A" : "#B3261E"}
                  strokeWidth="2"
                />
                <rect
                  x={c.x}
                  y={c.y}
                  width="24"
                  height={c.h}
                  rx="2"
                  fill={c.up ? "#1B6B4A" : "#B3261E"}
                  opacity="0.85"
                />
              </g>
            ))}
            <path
              d="M 90 165 Q 360 110, 710 55"
              fill="none"
              stroke="#0F2537"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
          </g>
        )}

        {(type === "capital-ladder" || type === "margin" || type === "gold-hedge" || type === "credit-yield-risk") && (
          <g>
            <rect x="90" y="135" width="120" height="55" rx="6" fill="#9A7B3E" opacity="0.16" stroke="#9A7B3E" strokeWidth="1.5" />
            <rect x="240" y="105" width="120" height="85" rx="6" fill="#0F2537" opacity="0.12" stroke="#0F2537" strokeWidth="1.5" />
            <rect x="390" y="72" width="120" height="118" rx="6" fill="#1B6B4A" opacity="0.14" stroke="#1B6B4A" strokeWidth="1.5" />
            <rect x="540" y="38" width="120" height="152" rx="6" fill="#0F2537" opacity="0.18" stroke="#0F2537" strokeWidth="1.5" />
          </g>
        )}
      </svg>

      <span className="absolute left-3 top-3 rounded-md border border-hairline bg-paper/95 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-navy">
        {LEVEL_LABEL[level]}
      </span>
    </div>
  );
}
