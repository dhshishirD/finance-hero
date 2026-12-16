import { DiagramType } from "@/data/compendium";

export function ConceptDiagram({ type }: { type: DiagramType }) {
  if (type === "drawdown") {
    const bars = [
      { loss: "-10%", gain: "+11%", lossH: 20, gainH: 22 },
      { loss: "-25%", gain: "+33%", lossH: 50, gainH: 66 },
      { loss: "-50%", gain: "+100%", lossH: 100, gainH: 165 },
      { loss: "-75%", gain: "+300%", lossH: 140, gainH: 210 },
    ];
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Drawdown vs. Recovery Effort
        </p>
        <svg viewBox="0 0 600 240" className="w-full h-auto">
          {bars.map((b, i) => {
            const x = 60 + i * 135;
            return (
              <g key={b.loss}>
                <rect x={x} y={200 - b.lossH} width="38" height={b.lossH} rx="4" fill="#B3261E" opacity="0.85" />
                <text x={x + 19} y={200 - b.lossH - 6} textAnchor="middle" fontSize="11" fill="#B3261E" fontFamily="monospace">
                  {b.loss}
                </text>
                <rect x={x + 44} y={200 - b.gainH} width="38" height={b.gainH} rx="4" fill="#0F2537" />
                <text x={x + 63} y={200 - b.gainH - 6} textAnchor="middle" fontSize="11" fill="#0F2537" fontFamily="monospace" fontWeight="600">
                  {b.gain}
                </text>
                <text x={x + 41} y="222" textAnchor="middle" fontSize="10" fill="#767670">
                  Case {i + 1}
                </text>
              </g>
            );
          })}
          <line x1="30" y1="200" x2="570" y2="200" stroke="#D5D0C7" strokeWidth="1" />
        </svg>
        <div className="mt-2 flex gap-5 text-xs text-slateInk">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-crimson inline-block" /> Drawdown
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-navy inline-block" /> Gain Required to Recover
          </span>
        </div>
      </div>
    );
  }

  if (type === "margin") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · Intrinsic Value vs. Purchase Price
        </p>
        <svg viewBox="0 0 600 200" className="w-full h-auto">
          <rect x="60" y="35" width="480" height="42" rx="6" fill="#FFFFFF" stroke="#0F2537" strokeWidth="1.5" />
          <text x="300" y="61" textAnchor="middle" fontSize="13" fill="#0F2537" fontWeight="600">
            Estimated Intrinsic Value ($100)
          </text>

          <rect x="60" y="105" width="310" height="42" rx="6" fill="#1B6B4A" opacity="0.14" stroke="#1B6B4A" strokeWidth="1.5" />
          <text x="215" y="131" textAnchor="middle" fontSize="13" fill="#1B6B4A" fontWeight="600">
            Disciplined Entry Price ($65)
          </text>

          <rect x="370" y="105" width="170" height="42" rx="6" fill="#9A7B3E" opacity="0.16" stroke="#9A7B3E" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="455" y="131" textAnchor="middle" fontSize="12" fill="#9A7B3E" fontWeight="600">
            35% Margin of Safety
          </text>

          <text x="300" y="178" textAnchor="middle" fontSize="11" fill="#4A4A46">
            Error buffer absorbs forecasting mistakes before permanent capital loss occurs.
          </text>
        </svg>
      </div>
    );
  }

  if (type === "asymmetry") {
    return (
      <div className="rounded-xl border border-hairline bg-alabaster p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
          Visual Law · 3:1 Payoff Geometry (40% Win Rate = +0.60R / Trade)
        </p>
        <svg viewBox="0 0 600 210" className="w-full h-auto">
          <line x1="40" y1="150" x2="560" y2="150" stroke="#D5D0C7" strokeWidth="1" />
          {[
            { label: "Trade 1", val: -1, win: false },
            { label: "Trade 2", val: -1, win: false },
            { label: "Trade 3", val: 3, win: true },
            { label: "Trade 4", val: -1, win: false },
            { label: "Trade 5", val: 3, win: true },
          ].map((t, i) => {
            const x = 68 + i * 100;
            const h = Math.abs(t.val) * 35;
            const y = t.win ? 150 - h : 150;
            return (
              <g key={t.label}>
                <rect
                  x={x}
                  y={y}
                  width="54"
                  height={h}
                  rx="4"
                  fill={t.win ? "#1B6B4A" : "#B3261E"}
                  opacity={t.win ? 0.9 : 0.78}
                />
                <text
                  x={x + 27}
                  y={t.win ? y - 7 : y + h + 14}
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="600"
                  fill={t.win ? "#1B6B4A" : "#B3261E"}
                >
                  {t.win ? "+3R" : "-1R"}
                </text>
                <text x={x + 27} y="200" textAnchor="middle" fontSize="10" fill="#767670">
                  {t.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // compounding
  return (
    <div className="rounded-xl border border-hairline bg-alabaster p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-mutedInk mb-3">
        Visual Law · Exponential Inflection Over 30 Years
      </p>
      <svg viewBox="0 0 600 210" className="w-full h-auto">
        <path
          d="M 50 175 Q 290 165, 550 30 L 550 175 Z"
          fill="rgba(15, 37, 55, 0.08)"
        />
        <path
          d="M 50 175 Q 290 165, 550 30"
          fill="none"
          stroke="#0F2537"
          strokeWidth="2.5"
        />
        <path
          d="M 50 175 L 550 125"
          fill="none"
          stroke="#9A7B3E"
          strokeWidth="1.8"
          strokeDasharray="5 4"
        />
        <circle cx="550" cy="30" r="4.5" fill="#1B6B4A" />
        <text x="542" y="22" textAnchor="end" fontSize="11" fill="#1B6B4A" fontWeight="600">
          80% of wealth arrives in final decade
        </text>
        <text x="50" y="195" fontSize="10" fill="#767670">Year 0</text>
        <text x="300" y="195" textAnchor="middle" fontSize="10" fill="#767670">Year 15</text>
        <text x="550" y="195" textAnchor="end" fontSize="10" fill="#767670">Year 30</text>
      </svg>
    </div>
  );
}
