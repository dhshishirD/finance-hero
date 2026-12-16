"use client";

import { useState } from "react";

// IRS Uniform Lifetime Table (effective 2022+) distribution periods for ages 73-95
const IRS_UNIFORM_TABLE: Record<number, number> = {
  73: 26.5,
  74: 25.5,
  75: 24.6,
  76: 23.7,
  77: 22.9,
  78: 22.0,
  79: 21.1,
  80: 20.2,
  81: 19.4,
  82: 18.5,
  83: 17.7,
  84: 16.8,
  85: 16.0,
  86: 15.2,
  87: 14.4,
  88: 13.7,
  89: 12.9,
  90: 12.2,
  91: 11.5,
  92: 10.8,
  93: 10.1,
  94: 9.5,
  95: 8.9,
};

export function RmdCalculator() {
  const [age, setAge] = useState(73);
  const [balance, setBalance] = useState(500000);
  const [expectedReturn, setExpectedReturn] = useState(5.5);

  const clampedAge = Math.min(95, Math.max(73, age));
  const factor = IRS_UNIFORM_TABLE[clampedAge] ?? 26.5;
  const rmdAmount = Math.round(balance / factor);
  const monthlyRmd = Math.round(rmdAmount / 12);
  const rmdPct = Number(((1 / factor) * 100).toFixed(2));

  // 5-year projection
  const projection: { age: number; startBal: number; factor: number; rmd: number }[] = [];
  let running = balance;
  for (let i = 0; i < 5; i++) {
    const a = Math.min(95, clampedAge + i);
    const f = IRS_UNIFORM_TABLE[a] ?? 8.9;
    const rmd = Math.round(running / f);
    projection.push({
      age: a,
      startBal: Math.round(running),
      factor: f,
      rmd,
    });
    running = Math.max(0, (running - rmd) * (1 + expectedReturn / 100));
  }

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          IRA &amp; 401(k) Distribution
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          Required Minimum Distribution (RMD) Calculator
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          Uses the IRS Uniform Lifetime Table (SECURE 2.0 Act starting age 73).
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Account Owner Age (73–95)
            </label>
            <input
              type="number"
              min={73}
              max={95}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Prior Year-End IRA / 401(k) Balance ($)
            </label>
            <input
              type="number"
              min={0}
              step={5000}
              value={balance}
              onChange={(e) => setBalance(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Expected Annual Return (%)
            </label>
            <input
              type="number"
              step="0.5"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-5 lg:col-span-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Annual RMD Required
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
                ${rmdAmount.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
                ${monthlyRmd.toLocaleString("en-US")}/mo equivalent
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                IRS Distribution Period
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-ink">
                {factor.toFixed(1)} yrs
              </p>
              <p className="mt-1 text-[11px] text-mutedInk">
                Age {clampedAge} factor
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Effective Withdrawal Rate
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
                {rmdPct}%
              </p>
              <p className="mt-1 text-[11px] text-mutedInk">
                Of year-end balance
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-hairline">
            <table className="w-full text-left text-xs">
              <thead className="bg-alabaster text-mutedInk uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-2.5">Age</th>
                  <th className="px-4 py-2.5">Est. Start Balance</th>
                  <th className="px-4 py-2.5">IRS Factor</th>
                  <th className="px-4 py-2.5">Required RMD</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline font-mono tabular-nums">
                {projection.map((row) => (
                  <tr key={row.age}>
                    <td className="px-4 py-2 font-sans text-ink">Age {row.age}</td>
                    <td className="px-4 py-2 text-slateInk">${row.startBal.toLocaleString("en-US")}</td>
                    <td className="px-4 py-2 text-slateInk">{row.factor.toFixed(1)}</td>
                    <td className="px-4 py-2 font-medium text-navy">${row.rmd.toLocaleString("en-US")}</td>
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
