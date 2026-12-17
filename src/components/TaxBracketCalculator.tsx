"use client";

import { useMemo, useState } from "react";

type Status = "single" | "married";

const SINGLE_BRACKETS: { cap: number; rate: number; label: string }[] = [
  { cap: 11925, rate: 10, label: "10%" },
  { cap: 48475, rate: 12, label: "12%" },
  { cap: 103350, rate: 22, label: "22%" },
  { cap: 197300, rate: 24, label: "24%" },
  { cap: 250525, rate: 32, label: "32%" },
  { cap: 626350, rate: 35, label: "35%" },
  { cap: Infinity, rate: 37, label: "37%" },
];

const MARRIED_BRACKETS: { cap: number; rate: number; label: string }[] = [
  { cap: 23850, rate: 10, label: "10%" },
  { cap: 96950, rate: 12, label: "12%" },
  { cap: 206700, rate: 22, label: "22%" },
  { cap: 394600, rate: 24, label: "24%" },
  { cap: 501050, rate: 32, label: "32%" },
  { cap: 751600, rate: 35, label: "35%" },
  { cap: Infinity, rate: 37, label: "37%" },
];

export function TaxBracketCalculator() {
  const [grossIncome, setGrossIncome] = useState(95000);
  const [status, setStatus] = useState<Status>("single");
  const [preTax401k, setPreTax401k] = useState(6000);

  const result = useMemo(() => {
    const stdDed = status === "single" ? 15750 : 31500;
    const taxable = Math.max(0, grossIncome - preTax401k - stdDed);
    const brackets = status === "single" ? SINGLE_BRACKETS : MARRIED_BRACKETS;

    const slices: { label: string; rate: number; incomeInBracket: number; tax: number }[] = [];
    let prev = 0;
    let totalTax = 0;
    let marginalRate = 10;

    for (const b of brackets) {
      if (taxable <= prev) break;
      const inSlice = Math.min(taxable, b.cap) - prev;
      const tax = inSlice * (b.rate / 100);
      totalTax += tax;
      marginalRate = b.rate;
      slices.push({
        label: b.label,
        rate: b.rate,
        incomeInBracket: Math.round(inSlice),
        tax: Math.round(tax),
      });
      prev = b.cap;
    }

    const effectiveOnGross =
      grossIncome > 0 ? Number(((totalTax / grossIncome) * 100).toFixed(1)) : 0;

    return {
      stdDed,
      taxable: Math.round(taxable),
      totalTax: Math.round(totalTax),
      marginalRate,
      effectiveOnGross,
      slices,
    };
  }, [grossIncome, status, preTax401k]);

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          US Federal Tax Math
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          Marginal vs. Effective Tax Bracket Visualizer
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          See exactly how much of your income is taxed in each progressive slice—and why a raise never reduces take-home pay.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Gross Annual Income ($)
            </label>
            <input
              type="number"
              min={0}
              step={1000}
              value={grossIncome}
              onChange={(e) => setGrossIncome(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Filing Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
              className="w-full rounded-lg border border-hairline bg-paper px-3 py-2 text-sm focus:border-navy focus:outline-none"
            >
              <option value="single">Single (Std Ded: $15,750)</option>
              <option value="married">Married Jointly (Std Ded: $31,500)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Pre-Tax 401(k) / HSA ($)
            </label>
            <input
              type="number"
              min={0}
              step={500}
              value={preTax401k}
              onChange={(e) => setPreTax401k(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-5 lg:col-span-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Top Marginal Bracket
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
                {result.marginalRate}%
              </p>
              <p className="mt-1 text-[11px] text-mutedInk">Only on top slice</p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                True Effective Federal Rate
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
                {result.effectiveOnGross}%
              </p>
              <p className="mt-1 text-[11px] text-mutedInk">Of total gross income</p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Total Federal Income Tax
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-ink">
                ${result.totalTax.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-[11px] text-mutedInk">
                Taxable: ${result.taxable.toLocaleString("en-US")}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-hairline">
            <table className="w-full text-left text-xs">
              <thead className="bg-alabaster text-mutedInk uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-2">Bracket</th>
                  <th className="px-4 py-2">Taxable Dollars in Slice</th>
                  <th className="px-4 py-2 text-right">Tax Owed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline font-mono tabular-nums">
                {result.slices.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-4 py-4 text-center font-sans text-mutedInk">
                      $0 federal income tax (covered by standard deduction).
                    </td>
                  </tr>
                ) : (
                  result.slices.map((s) => (
                    <tr key={s.label}>
                      <td className="px-4 py-2 font-medium text-navy">{s.label}</td>
                      <td className="px-4 py-2 text-slateInk">
                        ${s.incomeInBracket.toLocaleString("en-US")}
                      </td>
                      <td className="px-4 py-2 text-right text-ink">
                        ${s.tax.toLocaleString("en-US")}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
