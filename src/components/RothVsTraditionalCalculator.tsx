"use client";

import { useState } from "react";

export function RothVsTraditionalCalculator() {
  const [annualContrib, setAnnualContrib] = useState(7000);
  const [years, setYears] = useState(25);
  const [annualReturn, setAnnualReturn] = useState(8.0);
  const [currentTaxRate, setCurrentTaxRate] = useState(24);
  const [retireTaxRate, setRetireTaxRate] = useState(22);

  const r = annualReturn / 100;
  const growthFactor =
    r > 0 ? (Math.pow(1 + r, years) - 1) / r : years;

  // Pre-tax Traditional contribution compounds gross, then taxed at withdrawal
  const tradPreTaxBalance = Math.round(annualContrib * growthFactor);
  const tradAfterTax = Math.round(tradPreTaxBalance * (1 - retireTaxRate / 100));

  // Roth contribution uses after-tax dollars today, grows & withdraws 100% tax-free
  const rothAnnualAfterTax = annualContrib * (1 - currentTaxRate / 100);
  const rothAfterTax = Math.round(rothAnnualAfterTax * growthFactor);

  const winner =
    rothAfterTax > tradAfterTax
      ? "Roth IRA"
      : tradAfterTax > rothAfterTax
      ? "Traditional IRA"
      : "Tie";
  const diff = Math.abs(rothAfterTax - tradAfterTax);

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Tax-Bracket Arbitrage
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          Roth vs. Traditional IRA After-Tax Calculator
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          Compares equal pre-tax earning power after compounding and retirement taxes.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <TaxField label="Pre-Tax Annual Budget ($)" value={annualContrib} step={500} onChange={setAnnualContrib} />
          <TaxField label="Years to Retirement" value={years} step={1} onChange={setYears} />
          <TaxField label="Expected Return (%)" value={annualReturn} step={0.5} onChange={setAnnualReturn} />
          <TaxField label="Current Tax Rate (%)" value={currentTaxRate} step={1} onChange={setCurrentTaxRate} />
          <TaxField label="Retirement Tax Rate (%)" value={retireTaxRate} step={1} onChange={setRetireTaxRate} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Roth (100% Tax-Free)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
              ${rothAfterTax.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-mutedInk">After-tax spendable</p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Traditional (After Tax)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              ${tradAfterTax.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-mutedInk">
              Gross: ${tradPreTaxBalance.toLocaleString("en-US")}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Mathematical Advantage
            </p>
            <p className="mt-1 font-serif text-lg font-semibold text-ink">
              {winner}
            </p>
            <p className="mt-1 font-mono text-xs tabular-nums text-forest">
              +${diff.toLocaleString("en-US")} net
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TaxField({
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
