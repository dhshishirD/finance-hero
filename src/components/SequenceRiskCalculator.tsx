"use client";

import { useMemo, useState } from "react";

function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = Math.min(
    sorted.length - 1,
    Math.max(0, Math.floor((p / 100) * (sorted.length - 1)))
  );
  return sorted[idx];
}

export function SequenceRiskCalculator() {
  const [portfolio, setPortfolio] = useState(1000000);
  const [annualWithdrawal, setAnnualWithdrawal] = useState(40000);
  const [meanReturn, setMeanReturn] = useState(7.5);
  const [volatility, setVolatility] = useState(15.0);
  const [inflation, setInflation] = useState(2.5);
  const [years, setYears] = useState(30);
  const [runSeed, setRunSeed] = useState(2026);

  const sim = useMemo(() => {
    const numPaths = 500;
    const rand = seededRandom(runSeed);
    const mu = meanReturn / 100;
    const sigma = volatility / 100;
    const inf = inflation / 100;

    // Matrix of balances[year][path]
    const byYear: number[][] = Array.from({ length: years + 1 }, () => []);
    let survivedCount = 0;

    for (let p = 0; p < numPaths; p++) {
      let bal = portfolio;
      byYear[0].push(bal);
      let survived = true;

      for (let y = 1; y <= years; y++) {
        const u1 = Math.max(1e-6, rand());
        const u2 = rand();
        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        const r = mu + sigma * z;

        const withdrawalThisYear = annualWithdrawal * Math.pow(1 + inf, y - 1);
        bal = Math.max(0, bal * (1 + r) - withdrawalThisYear);
        if (bal <= 0) survived = false;
        byYear[y].push(bal);
      }
      if (survived) survivedCount++;
    }

    const p10: number[] = [];
    const p50: number[] = [];
    const p90: number[] = [];

    for (let y = 0; y <= years; y++) {
      const sorted = [...byYear[y]].sort((a, b) => a - b);
      p10.push(Math.round(percentile(sorted, 10)));
      p50.push(Math.round(percentile(sorted, 50)));
      p90.push(Math.round(percentile(sorted, 90)));
    }

    // Deterministic Early Crash vs Late Crash stress test (same geometric average)
    const runOrder = (earlyCrash: boolean) => {
      let bal = portfolio;
      const shock = [-0.25, -0.15, 0.22, 0.18];
      for (let y = 1; y <= years; y++) {
        let r = mu;
        if (earlyCrash && y <= 4) r = shock[y - 1];
        else if (!earlyCrash && y > years - 4) r = shock[y - (years - 4) - 1];
        const w = annualWithdrawal * Math.pow(1 + inf, y - 1);
        bal = Math.max(0, bal * (1 + r) - w);
      }
      return Math.round(bal);
    };

    return {
      survivalPct: Number(((survivedCount / numPaths) * 100).toFixed(1)),
      p10,
      p50,
      p90,
      earlyCrashEnd: runOrder(true),
      lateCrashEnd: runOrder(false),
    };
  }, [portfolio, annualWithdrawal, meanReturn, volatility, inflation, years, runSeed]);

  // SVG Chart
  const w = 680;
  const h = 250;
  const pad = { top: 20, right: 20, bottom: 28, left: 68 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const maxY = Math.max(sim.p90[sim.p90.length - 1], portfolio * 1.5, 1);

  const toX = (yr: number) => pad.left + (yr / Math.max(years, 1)) * plotW;
  const toY = (val: number) => pad.top + plotH - (val / maxY) * plotH;

  const makeLine = (arr: number[]) =>
    arr.map((v, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(v).toFixed(1)}`).join(" ");

  const coneArea = [
    ...sim.p90.map((v, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(v).toFixed(1)}`),
    ...[...sim.p10].reverse().map((v, i) => `L ${toX(years - i).toFixed(1)} ${toY(v).toFixed(1)}`),
    "Z",
  ].join(" ");

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-hairline pb-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-brass">
            Stochastic Retirement Lab · 500 Monte Carlo Paths
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
            Monte Carlo &amp; Sequence-of-Returns Risk Simulator
          </h2>
          <p className="mt-1 text-xs text-slateInk">
            Flat-return calculators lie. Test 500 randomized volatility paths and compare an early-retirement crash vs. a late-retirement crash.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setRunSeed((s) => s + 1)}
          className="self-start sm:self-auto rounded-lg border border-hairline bg-alabaster px-3.5 py-2 text-xs font-medium text-navy hover:border-navy"
        >
          Re-Run 500 Simulations
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1">
          <McField label="Starting Portfolio ($)" value={portfolio} step={25000} onChange={setPortfolio} />
          <McField label="Year-1 Withdrawal ($/yr)" value={annualWithdrawal} step={2000} onChange={setAnnualWithdrawal} />
          <div className="grid grid-cols-2 gap-3">
            <McField label="Mean Return (%)" value={meanReturn} step={0.5} onChange={setMeanReturn} />
            <McField label="Volatility σ (%)" value={volatility} step={1} onChange={setVolatility} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <McField label="Inflation (%)" value={inflation} step={0.25} onChange={setInflation} />
            <McField label="Horizon (Yrs)" value={years} step={1} onChange={setYears} />
          </div>
        </div>

        <div className="space-y-5 lg:col-span-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-hairline bg-alabaster p-3.5">
              <p className="text-[10px] uppercase tracking-wider text-mutedInk">Survival Probability</p>
              <p className={`mt-1 font-mono text-xl font-semibold tabular-nums ${sim.survivalPct >= 85 ? "text-forest" : "text-crimson"}`}>
                {sim.survivalPct}%
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-3.5">
              <p className="text-[10px] uppercase tracking-wider text-mutedInk">Median (50th %ile)</p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-navy">
                ${(sim.p50[years] / 1000).toFixed(0)}k
              </p>
            </div>
            <div className="rounded-xl border border-crimson/25 bg-crimson/5 p-3.5">
              <p className="text-[10px] uppercase tracking-wider text-crimson">If Crash in Yrs 1–4</p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-crimson">
                ${(sim.earlyCrashEnd / 1000).toFixed(0)}k
              </p>
            </div>
            <div className="rounded-xl border border-forest/25 bg-forest/5 p-3.5">
              <p className="text-[10px] uppercase tracking-wider text-forest">If Crash in Final 4 Yrs</p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-forest">
                ${(sim.lateCrashEnd / 1000).toFixed(0)}k
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-hairline bg-paper p-4">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              {[0.25, 0.5, 0.75, 1].map((pct) => {
                const y = toY(maxY * pct);
                return (
                  <g key={pct}>
                    <line x1={pad.left} y1={y} x2={w - pad.right} y2={y} stroke="#EFECE6" strokeWidth="1" />
                    <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#767670" fontFamily="monospace">
                      ${Math.round((maxY * pct) / 1000)}k
                    </text>
                  </g>
                );
              })}
              <path d={coneArea} fill="rgba(15, 37, 55, 0.08)" />
              <path d={makeLine(sim.p90)} fill="none" stroke="#1B6B4A" strokeWidth="1.6" strokeDasharray="4 3" />
              <path d={makeLine(sim.p50)} fill="none" stroke="#0F2537" strokeWidth="2.4" />
              <path d={makeLine(sim.p10)} fill="none" stroke="#B3261E" strokeWidth="1.8" />
              <text x={pad.left} y={h - 6} fontSize="10" fill="#767670">Year 0</text>
              <text x={w - pad.right} y={h - 6} textAnchor="end" fontSize="10" fill="#767670">Year {years}</text>
            </svg>
            <div className="mt-2 flex flex-wrap gap-5 text-xs text-slateInk">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 border-t-2 border-dashed border-forest inline-block" /> 90th Percentile (Favorable)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-navy inline-block" /> 50th Percentile (Median)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-crimson inline-block" /> 10th Percentile (Adverse Sequence)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function McField({
  label,
  value,
  step,
  onChange,
}: {
  label: string;
  value: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slateInk mb-1">{label}</label>
      <input
        type="number"
        value={value}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
      />
    </div>
  );
}
