"use client";

import { useEffect, useState } from "react";

type ScenarioKey = "steady" | "fee" | "crash";
const ORDER: ScenarioKey[] = ["steady", "fee", "crash"];

const SCENARIOS: Record<
  ScenarioKey,
  {
    label: string;
    endingValue: string;
    deltaNote: string;
    deltaColor: string;
    pathD: string;
    stroke: string;
    endY: number;
  }
> = {
  steady: {
    label: "Uninterrupted 8.5%",
    endingValue: "$1,155,825",
    deltaNote: "80% arrives in final third",
    deltaColor: "#1B6B4A",
    pathD: "M 32 186 Q 210 174, 388 28",
    stroke: "#0F2537",
    endY: 28,
  },
  fee: {
    label: "1.5% Fee Drag",
    endingValue: "$754,670",
    deltaNote: "-$401,155 lost to fees",
    deltaColor: "#9A7B3E",
    pathD: "M 32 186 Q 220 176, 388 86",
    stroke: "#9A7B3E",
    endY: 86,
  },
  crash: {
    label: "Early -50% Crash",
    endingValue: "$577,912",
    deltaNote: "Drawdown resets compounding",
    deltaColor: "#B3261E",
    pathD: "M 32 186 L 84 198 Q 235 182, 388 112",
    stroke: "#B3261E",
    endY: 112,
  },
};

export function HeroWealthCard() {
  const [active, setActive] = useState<ScenarioKey>("steady");
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (userPaused || isHovered) return;
    const timer = setInterval(() => {
      setActive((prev) => ORDER[(ORDER.indexOf(prev) + 1) % ORDER.length]);
    }, 5500);
    return () => clearInterval(timer);
  }, [userPaused, isHovered]);

  const current = SCENARIOS[active];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="rounded-2xl border border-hairline bg-alabaster p-6"
    >
      <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-mutedInk mb-3">
        <span>Archival Law · $100k Over 30 Years</span>
        <span className="font-mono font-semibold" style={{ color: current.deltaColor }}>
          {current.endingValue}
        </span>
      </div>

      {/* 3-Scenario Interactive Pills */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => {
          const isSelected = active === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setUserPaused(true);
                setActive(key);
              }}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                isSelected
                  ? "bg-navy text-white"
                  : "border border-hairline bg-paper text-slateInk hover:border-navy hover:text-ink"
              }`}
            >
              {SCENARIOS[key].label}
            </button>
          );
        })}
      </div>

      <svg viewBox="0 0 420 220" className="w-full h-auto">
        <defs>
          <pattern id="heroGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#E5E2DC" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="420" height="220" rx="8" fill="#FFFFFF" />
        <rect width="420" height="220" rx="8" fill="url(#heroGrid)" opacity="0.7" />

        {/* Ghost reference of uninterrupted compounding */}
        {active !== "steady" && (
          <path
            d={SCENARIOS.steady.pathD}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
        )}

        {/* Active Curve */}
        <path
          d={current.pathD}
          fill="none"
          stroke={current.stroke}
          strokeWidth="2.8"
          className="fh-draw-curve transition-colors duration-300"
          key={active}
        />

        <circle
          cx="388"
          cy={current.endY}
          r="5"
          fill={current.deltaColor}
          className="fh-beacon"
        />
        <text
          x="380"
          y={Math.max(18, current.endY - 10)}
          textAnchor="end"
          fontSize="10"
          fill={current.deltaColor}
          fontWeight="600"
        >
          {current.deltaNote}
        </text>
        <text x="32" y="206" fontSize="10" fill="#767670">Year 0</text>
        <text x="210" y="206" textAnchor="middle" fontSize="10" fill="#767670">Year 15</text>
        <text x="388" y="206" textAnchor="end" fontSize="10" fill="#767670">Year 30</text>
      </svg>

      <p className="mt-3 text-xs text-slateInk leading-relaxed">
        Click any scenario above to see how fees and early drawdowns bend a
        30-year compounding curve.
      </p>
    </div>
  );
}
