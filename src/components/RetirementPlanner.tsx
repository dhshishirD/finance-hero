"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

interface RetirementRow {
  age: number;
  contributed: number;
  employerMatchTotal: number;
  nominalBalance: number;
  realBalance: number;
}

export function RetirementPlanner() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retireAge, setRetireAge] = useState(65);
  const [currentSavings, setCurrentSavings] = useState(25000);
  const [monthlyContrib, setMonthlyContrib] = useState(800);
  const [employerMatchMonthly, setEmployerMatchMonthly] = useState(250);
  const [annualReturn, setAnnualReturn] = useState(8.0);
  const [inflation, setInflation] = useState(2.5);

  const years = Math.max(1, retireAge - currentAge);

  const schedule = useMemo<RetirementRow[]>(() => {
    const rows: RetirementRow[] = [];
    const r = annualReturn / 100 / 12;
    const inf = inflation / 100;
    let balance = currentSavings;
    let contributed = currentSavings;
    let matchTotal = 0;

    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + r) + monthlyContrib + employerMatchMonthly;
        contributed += monthlyContrib;
        matchTotal += employerMatchMonthly;
      }
      const realBalance = balance / Math.pow(1 + inf, y);
      rows.push({
        age: currentAge + y,
        contributed: Math.round(contributed),
        employerMatchTotal: Math.round(matchTotal),
        nominalBalance: Math.round(balance),
        realBalance: Math.round(realBalance),
      });
    }
    return rows;
  }, [
    currentAge,
    years,
    currentSavings,
    monthlyContrib,
    employerMatchMonthly,
    annualReturn,
    inflation,
  ]);

  const finalRow = schedule[schedule.length - 1] ?? {
    age: retireAge,
    contributed: currentSavings,
    employerMatchTotal: 0,
    nominalBalance: currentSavings,
    realBalance: currentSavings,
  };

  // 4% Safe Withdrawal Rule in today's purchasing power
  const safeMonthlyIncomeReal = Math.round((finalRow.realBalance * 0.04) / 12);
  const safeAnnualIncomeReal = Math.round(finalRow.realBalance * 0.04);

  // SVG Geometry
  const width = 680;
  const height = 240;
  const pad = { top: 20, right: 20, bottom: 28, left: 64 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxVal = Math.max(finalRow.nominalBalance, 1);

  const toX = (idx: number) => pad.left + (idx / Math.max(years, 1)) * plotW;
  const toY = (val: number) => pad.top + plotH - (val / maxVal) * plotH;

  const nominalPath = [
    `M ${toX(0)} ${toY(currentSavings)}`,
    ...schedule.map((d, idx) => `L ${toX(idx + 1)} ${toY(d.nominalBalance)}`),
  ].join(" ");

  const realPath = [
    `M ${toX(0)} ${toY(currentSavings)}`,
    ...schedule.map((d, idx) => `L ${toX(idx + 1)} ${toY(d.realBalance)}`),
  ].join(" ");

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-hairline pb-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-brass">
            Retirement, 401(k) &amp; Roth IRA Planner
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
            Safe 4% Withdrawal &amp; Employer Match Engine
          </h2>
        </div>
        <Link
          href="/learn/how-to-start-investing"
          className="text-xs font-medium text-navy underline decoration-brass underline-offset-4 hover:text-ink"
        >
          Read the 4-Stage Capital Ladder →
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1">
          <div className="grid grid-cols-2 gap-3">
            <InputBox label="Current Age" value={currentAge} min={18} max={80} onChange={setCurrentAge} />
            <InputBox label="Retire Age" value={retireAge} min={currentAge + 1} max={85} onChange={setRetireAge} />
          </div>
          <InputBox label="Current 401(k) / IRA ($)" value={currentSavings} min={0} step={1000} onChange={setCurrentSavings} />
          <InputBox label="Your Monthly Contribution ($)" value={monthlyContrib} min={0} step={50} onChange={setMonthlyContrib} />
          <InputBox label="Employer Match ($/mo)" value={employerMatchMonthly} min={0} step={25} onChange={setEmployerMatchMonthly} />
          <div className="grid grid-cols-2 gap-3">
            <InputBox label="Return (%)" value={annualReturn} min={1} max={18} step={0.5} onChange={setAnnualReturn} />
            <InputBox label="Inflation (%)" value={inflation} min={0} max={10} step={0.25} onChange={setInflation} />
          </div>
        </div>

        {/* Outputs */}
        <div className="space-y-6 lg:col-span-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Nest Egg at Age {retireAge}
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
                ${finalRow.nominalBalance.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
                Real: ${finalRow.realBalance.toLocaleString("en-US")}
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                4% Safe Income (Today&apos;s $)
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
                ${safeMonthlyIncomeReal.toLocaleString("en-US")}/mo
              </p>
              <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
                ${safeAnnualIncomeReal.toLocaleString("en-US")}/year
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Free Employer Match
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-ink">
                ${finalRow.employerMatchTotal.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-[11px] text-mutedInk">
                Direct 401(k) contributions
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-hairline bg-paper p-4">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
              {[0.25, 0.5, 0.75, 1].map((pct) => {
                const y = toY(maxVal * pct);
                return (
                  <g key={pct}>
                    <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="#EFECE6" strokeWidth="1" />
                    <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#767670" fontFamily="monospace">
                      ${Math.round((maxVal * pct) / 1000)}k
                    </text>
                  </g>
                );
              })}
              <path d={nominalPath} fill="none" stroke="#0F2537" strokeWidth="2.2" />
              <path d={realPath} fill="none" stroke="#1B6B4A" strokeWidth="2" strokeDasharray="5 4" />
              <text x={pad.left} y={height - 6} fontSize="10" fill="#767670">Age {currentAge}</text>
              <text x={width - pad.right} y={height - 6} textAnchor="end" fontSize="10" fill="#767670">Age {retireAge}</text>
            </svg>
            <div className="mt-2 flex flex-wrap gap-5 text-xs text-slateInk">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-navy inline-block" /> Nominal Nest Egg
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 border-t-2 border-dashed border-forest inline-block" /> Real Purchasing Power (Inflation-Adjusted)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputBox({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slateInk mb-1">{label}</label>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-lg border border-hairline bg-paper px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
      />
    </div>
  );
}
