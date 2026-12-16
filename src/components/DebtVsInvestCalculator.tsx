"use client";

import { useState } from "react";

export function DebtVsInvestCalculator() {
  const [amount, setAmount] = useState(15000);
  const [debtApr, setDebtApr] = useState(9.5);
  const [expectedReturn, setExpectedReturn] = useState(8.0);
  const [taxDragPct, setTaxDragPct] = useState(15);
  const [years, setYears] = useState(5);

  const afterTaxReturn = expectedReturn * (1 - taxDragPct / 100);
  const debtSaved = Math.round(amount * Math.pow(1 + debtApr / 100, years) - amount);
  const investGained = Math.round(
    amount * Math.pow(1 + afterTaxReturn / 100, years) - amount
  );

  const winner =
    debtApr > afterTaxReturn
      ? "Pay Down Debt First"
      : investGained > debtSaved
      ? "Invest Surplus"
      : "Tie";
  const netEdge = Math.abs(debtSaved - investGained);

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Order of Operations Tool
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          Pay Debt vs. Invest Calculator
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          Paying off debt is a guaranteed, tax-free return equal to its APR. Compare it honestly against after-tax market returns.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <Field label="Extra Cash / Debt ($)" value={amount} step={500} onChange={setAmount} />
          <Field label="Debt APR (%)" value={debtApr} step={0.25} onChange={setDebtApr} />
          <Field label="Expected Market Return (%)" value={expectedReturn} step={0.5} onChange={setExpectedReturn} />
          <Field label="Investment Tax Drag (%)" value={taxDragPct} step={1} onChange={setTaxDragPct} />
          <Field label="Horizon (Years)" value={years} step={1} onChange={setYears} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Guaranteed Debt Savings
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              ${debtSaved.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-mutedInk">
              {debtApr}% risk-free return
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              After-Tax Investing Gain
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
              ${investGained.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-mutedInk">
              {afterTaxReturn.toFixed(2)}% net annual
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Mathematical Verdict
            </p>
            <p className="mt-1 font-serif text-lg font-semibold text-ink">
              {winner}
            </p>
            <p className="mt-1 font-mono text-xs tabular-nums text-forest">
              +${netEdge.toLocaleString("en-US")} advantage
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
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
