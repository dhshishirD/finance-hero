"use client";

import { useMemo, useState } from "react";

export function RsuTaxCalculator() {
  const [vestedRsuValue, setVestedRsuValue] = useState(60000);
  const [marginalFedPct, setMarginalFedPct] = useState(32);
  const [stateTaxPct, setStateTaxPct] = useState(9.3);
  const [aboveSsCap, setAboveSsCap] = useState(false);

  const calc = useMemo(() => {
    const val = Math.max(0, vestedRsuValue);
    // Standard employer supplemental withholding = 22% federal (unless >$1M)
    const fedWithheld = val * 0.22;
    const actualFedTax = val * (marginalFedPct / 100);
    const ficaRate = aboveSsCap ? 0.0145 : 0.0765;
    const ficaTax = val * ficaRate;
    const stateTax = val * (stateTaxPct / 100);

    const fedShortfall = Math.max(0, actualFedTax - fedWithheld);
    const totalTaxOwed = actualFedTax + ficaTax + stateTax;
    const netAfterAllTaxes = Math.max(0, val - totalTaxOwed);

    return {
      fedWithheld: Math.round(fedWithheld),
      actualFedTax: Math.round(actualFedTax),
      fedShortfall: Math.round(fedShortfall),
      ficaTax: Math.round(ficaTax),
      stateTax: Math.round(stateTax),
      totalTaxOwed: Math.round(totalTaxOwed),
      netAfterAllTaxes: Math.round(netAfterAllTaxes),
      effectiveTotalPct: val > 0 ? Number(((totalTaxOwed / val) * 100).toFixed(1)) : 0,
    };
  }, [vestedRsuValue, marginalFedPct, stateTaxPct, aboveSsCap]);

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Equity Compensation &amp; Tax Planning
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          RSU 22% Supplemental Withholding Gap Estimator
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          Employers typically withhold only 22% federal tax on vested RSUs. If you are in the 24%–37% bracket, calculate your exact April tax shortfall before spending vested shares.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Vested RSU Value ($)
            </label>
            <input
              type="number"
              min={0}
              step={2500}
              value={vestedRsuValue}
              onChange={(e) => setVestedRsuValue(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slateInk mb-1">
                Your Marginal Fed Rate (%)
              </label>
              <select
                value={marginalFedPct}
                onChange={(e) => setMarginalFedPct(Number(e.target.value))}
                className="w-full rounded-lg border border-hairline bg-paper px-3 py-2 font-mono text-sm focus:border-navy focus:outline-none"
              >
                <option value={22}>22%</option>
                <option value={24}>24%</option>
                <option value={32}>32%</option>
                <option value={35}>35%</option>
                <option value={37}>37%</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slateInk mb-1">
                State Tax Rate (%)
              </label>
              <input
                type="number"
                min={0}
                max={14}
                step={0.1}
                value={stateTaxPct}
                onChange={(e) => setStateTaxPct(Number(e.target.value))}
                className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
              />
            </div>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slateInk">
            <input
              type="checkbox"
              checked={aboveSsCap}
              onChange={(e) => setAboveSsCap(e.target.checked)}
              className="accent-navy"
            />
            Already above Social Security wage cap (1.45% Medicare only)
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
          <div className="rounded-xl border border-crimson/30 bg-crimson/5 p-4">
            <p className="text-[11px] uppercase tracking-wider text-crimson">
              April Federal Shortfall
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-crimson">
              -${calc.fedShortfall.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-slateInk tabular-nums">
              Withheld 22% (${calc.fedWithheld.toLocaleString("en-US")}) vs. {marginalFedPct}% owed
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Total All-In Tax ({calc.effectiveTotalPct}%)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              ${calc.totalTaxOwed.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
              FICA ${calc.ficaTax.toLocaleString("en-US")} · State ${calc.stateTax.toLocaleString("en-US")}
            </p>
          </div>
          <div className="rounded-xl border border-forest/30 bg-forest/5 p-4">
            <p className="text-[11px] uppercase tracking-wider text-forest">
              True Net Value Kept
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
              ${calc.netAfterAllTaxes.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-slateInk">
              After fed, FICA &amp; state
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
