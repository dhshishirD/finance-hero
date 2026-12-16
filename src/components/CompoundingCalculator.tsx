"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

interface YearRow {
  year: number;
  contributed: number;
  interestEarned: number;
  nominalBalance: number;
  realBalance: number;
}

export function CompoundingCalculator() {
  const [initial, setInitial] = useState(10000);
  const [monthly, setMonthly] = useState(500);
  const [annualReturn, setAnnualReturn] = useState(8.5);
  const [inflation, setInflation] = useState(2.5);
  const [years, setYears] = useState(25);

  const schedule = useMemo<YearRow[]>(() => {
    const rows: YearRow[] = [];
    const r = annualReturn / 100 / 12;
    const inf = inflation / 100;
    let balance = initial;
    let totalContributed = initial;

    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + r) + monthly;
        totalContributed += monthly;
      }
      const realBalance = balance / Math.pow(1 + inf, y);
      rows.push({
        year: y,
        contributed: Math.round(totalContributed),
        interestEarned: Math.round(balance - totalContributed),
        nominalBalance: Math.round(balance),
        realBalance: Math.round(realBalance),
      });
    }
    return rows;
  }, [initial, monthly, annualReturn, inflation, years]);

  const finalRow = schedule[schedule.length - 1] ?? {
    year: 0,
    contributed: initial,
    interestEarned: 0,
    nominalBalance: initial,
    realBalance: initial,
  };

  // SVG Chart geometry
  const width = 680;
  const height = 260;
  const pad = { top: 20, right: 20, bottom: 28, left: 64 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxVal = Math.max(finalRow.nominalBalance, 1);

  const toX = (year: number) => pad.left + (year / Math.max(years, 1)) * plotW;
  const toY = (val: number) => pad.top + plotH - (val / maxVal) * plotH;

  const nominalPath = [
    `M ${toX(0)} ${toY(initial)}`,
    ...schedule.map((d) => `L ${toX(d.year)} ${toY(d.nominalBalance)}`),
  ].join(" ");

  const nominalArea = `${nominalPath} L ${toX(years)} ${toY(0)} L ${toX(0)} ${toY(0)} Z`;

  const realPath = [
    `M ${toX(0)} ${toY(initial)}`,
    ...schedule.map((d) => `L ${toX(d.year)} ${toY(d.realBalance)}`),
  ].join(" ");

  const contribPath = [
    `M ${toX(0)} ${toY(initial)}`,
    ...schedule.map((d) => `L ${toX(d.year)} ${toY(d.contributed)}`),
  ].join(" ");

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-hairline pb-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-brass">
            Compounding Engine
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
            Nominal vs. Inflation-Adjusted Wealth
          </h2>
        </div>
        <Link
          href="/simulator"
          className="text-xs font-medium text-navy underline decoration-brass underline-offset-4 hover:text-ink"
        >
          Test returns in Trading Lab →
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-4 lg:col-span-4">
          <NumberField
            label="Starting Capital ($)"
            value={initial}
            min={0}
            step={500}
            onChange={setInitial}
          />
          <NumberField
            label="Monthly Contribution ($)"
            value={monthly}
            min={0}
            step={50}
            onChange={setMonthly}
          />
          <NumberField
            label="Expected Annual Return (%)"
            value={annualReturn}
            min={0}
            max={30}
            step={0.5}
            onChange={setAnnualReturn}
          />
          <NumberField
            label="Annual Inflation (%)"
            value={inflation}
            min={0}
            max={15}
            step={0.25}
            onChange={setInflation}
          />
          <div>
            <div className="flex justify-between text-xs font-medium text-slateInk mb-1">
              <span>Time Horizon</span>
              <span className="font-mono tabular-nums text-ink">{years} Years</span>
            </div>
            <input
              type="range"
              min={3}
              max={45}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-navy"
            />
          </div>
        </div>

        {/* Visual Output */}
        <div className="space-y-6 lg:col-span-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Future Value (Nominal)
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
                ${finalRow.nominalBalance.toLocaleString("en-US")}
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Purchasing Power (Real)
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
                ${finalRow.realBalance.toLocaleString("en-US")}
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Compounded Growth
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-ink">
                ${finalRow.interestEarned.toLocaleString("en-US")}
              </p>
            </div>
          </div>

          {/* Crisp SVG Graph */}
          <div className="rounded-xl border border-hairline bg-paper p-4">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
              {[0.25, 0.5, 0.75, 1].map((pct) => {
                const y = toY(maxVal * pct);
                return (
                  <g key={pct}>
                    <line
                      x1={pad.left}
                      y1={y}
                      x2={width - pad.right}
                      y2={y}
                      stroke="#EFECE6"
                      strokeWidth="1"
                    />
                    <text
                      x={pad.left - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="#767670"
                      fontFamily="monospace"
                    >
                      ${Math.round((maxVal * pct) / 1000)}k
                    </text>
                  </g>
                );
              })}

              <path d={nominalArea} fill="rgba(15, 37, 55, 0.07)" />
              <path d={nominalPath} fill="none" stroke="#0F2537" strokeWidth="2.2" />
              <path
                d={realPath}
                fill="none"
                stroke="#1B6B4A"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <path d={contribPath} fill="none" stroke="#9A7B3E" strokeWidth="1.6" />

              <text
                x={pad.left}
                y={height - 6}
                fontSize="10"
                fill="#767670"
              >
                Year 0
              </text>
              <text
                x={width - pad.right}
                y={height - 6}
                textAnchor="end"
                fontSize="10"
                fill="#767670"
              >
                Year {years}
              </text>
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-5 text-xs text-slateInk">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-navy inline-block" /> Nominal Value
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 border-t-2 border-dashed border-forest inline-block" /> Real Purchasing Power
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-brass inline-block" /> Total Principal Contributed
              </span>
            </div>
          </div>

          {/* Compact Milestone Table */}
          <div className="overflow-x-auto rounded-xl border border-hairline">
            <table className="w-full text-left text-xs">
              <thead className="bg-alabaster text-mutedInk uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-2.5">Year</th>
                  <th className="px-4 py-2.5">Contributed</th>
                  <th className="px-4 py-2.5">Compound Interest</th>
                  <th className="px-4 py-2.5">Nominal Balance</th>
                  <th className="px-4 py-2.5">Real Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline font-mono tabular-nums">
                {schedule
                  .filter(
                    (r) =>
                      r.year === 1 ||
                      r.year % 5 === 0 ||
                      r.year === schedule.length
                  )
                  .map((r) => (
                    <tr key={r.year}>
                      <td className="px-4 py-2 font-sans text-ink">Year {r.year}</td>
                      <td className="px-4 py-2 text-slateInk">${r.contributed.toLocaleString("en-US")}</td>
                      <td className="px-4 py-2 text-forest">+${r.interestEarned.toLocaleString("en-US")}</td>
                      <td className="px-4 py-2 font-medium text-ink">${r.nominalBalance.toLocaleString("en-US")}</td>
                      <td className="px-4 py-2 text-slateInk">${r.realBalance.toLocaleString("en-US")}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function NumberField({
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
      <label className="block text-xs font-medium text-slateInk mb-1">
        {label}
      </label>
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
