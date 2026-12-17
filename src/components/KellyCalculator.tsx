"use client";

import { useMemo, useState } from "react";

export function KellyCalculator() {
  const [winRatePct, setWinRatePct] = useState(52);
  const [payoffRatio, setPayoffRatio] = useState(1.6); // Win size / Loss size (b)

  const stats = useMemo(() => {
    const p = Math.min(0.99, Math.max(0.01, winRatePct / 100));
    const q = 1 - p;
    const b = Math.max(0.1, payoffRatio);

    // Classic Kelly: f* = (bp - q) / b = p - q/b
    const rawKelly = p - q / b;
    const fullKellyPct = Math.max(0, rawKelly * 100);
    const halfKellyPct = fullKellyPct / 2;
    const quarterKellyPct = fullKellyPct / 4;
    const doubleKellyPct = Math.min(95, fullKellyPct * 2);

    // Expected geometric log growth per trade: G(f) = p*ln(1 + b*f) + q*ln(1 - f)
    const geoGrowthPct = (fracPct: number) => {
      const f = fracPct / 100;
      if (f <= 0 || f >= 1) return 0;
      const g = p * Math.log(1 + b * f) + q * Math.log(1 - f);
      return Number(((Math.exp(g) - 1) * 100).toFixed(2));
    };

    const curvePoints: { f: number; g: number }[] = [];
    const maxF = Math.min(90, Math.max(30, Math.ceil(fullKellyPct * 2.4)));
    for (let f = 0; f <= maxF; f += Math.max(1, Math.floor(maxF / 35))) {
      curvePoints.push({ f, g: geoGrowthPct(f) });
    }

    return {
      hasEdge: rawKelly > 0,
      fullKellyPct: Number(fullKellyPct.toFixed(1)),
      halfKellyPct: Number(halfKellyPct.toFixed(1)),
      quarterKellyPct: Number(quarterKellyPct.toFixed(1)),
      doubleKellyPct: Number(doubleKellyPct.toFixed(1)),
      geoQuarter: geoGrowthPct(quarterKellyPct),
      geoHalf: geoGrowthPct(halfKellyPct),
      geoFull: geoGrowthPct(fullKellyPct),
      geoDouble: geoGrowthPct(doubleKellyPct),
      curvePoints,
      maxF,
    };
  }, [winRatePct, payoffRatio]);

  // SVG Curve
  const w = 640;
  const h = 210;
  const pad = { top: 20, right: 20, bottom: 28, left: 52 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const minG = Math.min(0, ...stats.curvePoints.map((c) => c.g));
  const maxG = Math.max(0.5, ...stats.curvePoints.map((c) => c.g));
  const spanG = Math.max(0.5, maxG - minG);

  const toX = (f: number) => pad.left + (f / Math.max(stats.maxF, 1)) * plotW;
  const toY = (g: number) => pad.top + plotH - ((g - minG) / spanG) * plotH;

  const pathD = stats.curvePoints
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${toX(pt.f).toFixed(1)} ${toY(pt.g).toFixed(1)}`)
    .join(" ");

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Information Theory &amp; Geometric Growth (Kelly 1956 / Thorp)
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          Kelly Criterion &amp; Over-Betting Ruin Lab
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          Why Half-Kelly captures 75% of maximum geometric growth with a fraction of the drawdown—and why betting 2× Kelly drives growth negative.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slateInk mb-1">
              <span>Win Probability (p)</span>
              <span className="font-mono tabular-nums text-ink">{winRatePct}%</span>
            </div>
            <input
              type="range"
              min={20}
              max={80}
              value={winRatePct}
              onChange={(e) => setWinRatePct(Number(e.target.value))}
              className="w-full accent-navy"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slateInk mb-1">
              <span>Reward : Risk Payoff (b)</span>
              <span className="font-mono tabular-nums text-ink">{payoffRatio.toFixed(1)} : 1</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4.0}
              step={0.1}
              value={payoffRatio}
              onChange={(e) => setPayoffRatio(Number(e.target.value))}
              className="w-full accent-navy"
            />
          </div>

          <div className="rounded-xl border border-hairline bg-alabaster p-4 text-xs space-y-1.5">
            <p className="font-medium text-navy">
              {stats.hasEdge
                ? `Optimal Full Kelly: ${stats.fullKellyPct}% per trade`
                : "Negative Expectancy — Optimal Bet = 0%"}
            </p>
            <p className="text-slateInk">
              Institutional desks typically size at <strong>Quarter or Half Kelly</strong> ({stats.quarterKellyPct}%–{stats.halfKellyPct}%) to account for estimation error.
            </p>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <KellyTile label="Quarter Kelly" pct={stats.quarterKellyPct} geo={stats.geoQuarter} tone="forest" />
            <KellyTile label="Half Kelly (Pro)" pct={stats.halfKellyPct} geo={stats.geoHalf} tone="forest" />
            <KellyTile label="Full Kelly (Peak)" pct={stats.fullKellyPct} geo={stats.geoFull} tone="navy" />
            <KellyTile label="2× Kelly (Overbet)" pct={stats.doubleKellyPct} geo={stats.geoDouble} tone="crimson" />
          </div>

          <div className="rounded-xl border border-hairline bg-paper p-4">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              <line x1={pad.left} y1={toY(0)} x2={w - pad.right} y2={toY(0)} stroke="#D5D0C7" strokeWidth="1" strokeDasharray="4 3" />
              <path d={pathD} fill="none" stroke="#0F2537" strokeWidth="2.4" />
              {stats.hasEdge && (
                <>
                  <circle cx={toX(stats.halfKellyPct)} cy={toY(stats.geoHalf)} r="4.5" fill="#1B6B4A" />
                  <circle cx={toX(stats.fullKellyPct)} cy={toY(stats.geoFull)} r="4.5" fill="#9A7B3E" />
                </>
              )}
              <text x={pad.left} y={h - 6} fontSize="10" fill="#767670">0% Risk</text>
              <text x={w - pad.right} y={h - 6} textAnchor="end" fontSize="10" fill="#767670">{stats.maxF}% Risk/Trade</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function KellyTile({
  label,
  pct,
  geo,
  tone,
}: {
  label: string;
  pct: number;
  geo: number;
  tone: "forest" | "navy" | "crimson";
}) {
  const color =
    tone === "forest" ? "text-forest" : tone === "crimson" ? "text-crimson" : "text-navy";
  return (
    <div className="rounded-xl border border-hairline bg-alabaster p-3.5">
      <p className="text-[10px] uppercase tracking-wider text-mutedInk">{label}</p>
      <p className={`mt-1 font-mono text-lg font-semibold tabular-nums ${color}`}>
        {pct}% size
      </p>
      <p className="mt-0.5 font-mono text-[11px] text-slateInk tabular-nums">
        {geo >= 0 ? "+" : ""}{geo}% / trade
      </p>
    </div>
  );
}
