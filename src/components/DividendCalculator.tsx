"use client";

import { useMemo, useState } from "react";

export function DividendCalculator() {
  const [principal, setPrincipal] = useState(50000);
  const [monthlyAdd, setMonthlyAdd] = useState(400);
  const [divYield, setDivYield] = useState(3.5);
  const [divGrowth, setDivGrowth] = useState(6.0);
  const [priceGrowth, setPriceGrowth] = useState(4.5);
  const [drip, setDrip] = useState(true);
  const [years, setYears] = useState(20);

  const summary = useMemo(() => {
    let portfolio = principal;
    let currentYield = divYield / 100;
    let annualIncome = portfolio * currentYield;

    for (let y = 1; y <= years; y++) {
      const yearlyContribs = monthlyAdd * 12;
      annualIncome = portfolio * currentYield;
      portfolio =
        portfolio * (1 + priceGrowth / 100) +
        yearlyContribs +
        (drip ? annualIncome : 0);
      currentYield = currentYield * ((1 + divGrowth / 100) / (1 + priceGrowth / 100));
    }

    const finalAnnualDiv = Math.round(portfolio * currentYield);
    const totalContributed = principal + monthlyAdd * 12 * years;
    const yieldOnCost =
      totalContributed > 0
        ? Number(((finalAnnualDiv / totalContributed) * 100).toFixed(2))
        : 0;

    return {
      finalPortfolio: Math.round(portfolio),
      finalAnnualDiv,
      finalMonthlyDiv: Math.round(finalAnnualDiv / 12),
      yieldOnCost,
    };
  }, [principal, monthlyAdd, divYield, divGrowth, priceGrowth, drip, years]);

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Passive Cash-Flow Engine
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          Dividend &amp; Yield-on-Cost Calculator
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <DivField label="Starting Capital ($)" value={principal} step={1000} onChange={setPrincipal} />
          <DivField label="Monthly Addition ($)" value={monthlyAdd} step={50} onChange={setMonthlyAdd} />
          <DivField label="Starting Yield (%)" value={divYield} step={0.25} onChange={setDivYield} />
          <DivField label="Dividend Growth (%/yr)" value={divGrowth} step={0.5} onChange={setDivGrowth} />
          <DivField label="Price Growth (%/yr)" value={priceGrowth} step={0.5} onChange={setPriceGrowth} />
          <DivField label="Horizon (Years)" value={years} step={1} onChange={setYears} />
          <label className="col-span-2 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-ink pt-1">
            <input
              type="checkbox"
              checked={drip}
              onChange={(e) => setDrip(e.target.checked)}
              className="accent-navy"
            />
            Reinvest Dividends Automatically (DRIP)
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Annual Dividend (Year {years})
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
              ${summary.finalAnnualDiv.toLocaleString("en-US")}/yr
            </p>
            <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
              ${summary.finalMonthlyDiv.toLocaleString("en-US")}/mo passive
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Portfolio Value
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              ${summary.finalPortfolio.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-mutedInk">
              {drip ? "With DRIP enabled" : "Without DRIP"}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Yield on Cost
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-ink">
              {summary.yieldOnCost}%
            </p>
            <p className="mt-1 text-[11px] text-mutedInk">
              On total cash invested
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DivField({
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
