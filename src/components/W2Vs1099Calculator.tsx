"use client";

import { useMemo, useState } from "react";

export function W2Vs1099Calculator() {
  const [w2Salary, setW2Salary] = useState(95000);
  const [healthBenefitAnnual, setHealthBenefitAnnual] = useState(7200);
  const [k401MatchPct, setK401MatchPct] = useState(4);
  const [ptoDays, setPtoDays] = useState(20);
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(35);
  const [bizExpensesAnnual, setBizExpensesAnnual] = useState(3000);

  const calc = useMemo(() => {
    const employerFica = Math.min(w2Salary, 176100) * 0.0765;
    const employerMatch = w2Salary * (k401MatchPct / 100);
    const totalW2Package =
      w2Salary + healthBenefitAnnual + employerMatch + employerFica;

    // 52 weeks minus PTO/holidays
    const workingWeeks = Math.max(1, 52 - ptoDays / 5);
    const annualBillableHours = Math.max(
      1,
      Math.round(workingWeeks * billableHoursPerWeek)
    );

    // 1099 contractor also pays extra ~7.65% SE half + self-funded overhead
    const breakEvenAnnualGross = totalW2Package + bizExpensesAnnual;
    const breakEvenHourly = Math.ceil(breakEvenAnnualGross / annualBillableHours);
    const targetHourlyWithMargin = Math.ceil(breakEvenHourly * 1.15);
    const w2HourlyNominal = Math.round(w2Salary / 2080);

    return {
      totalW2Package: Math.round(totalW2Package),
      annualBillableHours,
      w2HourlyNominal,
      breakEvenHourly,
      targetHourlyWithMargin,
      multiplier:
        w2HourlyNominal > 0
          ? Number((breakEvenHourly / w2HourlyNominal).toFixed(2))
          : 0,
    };
  }, [
    w2Salary,
    healthBenefitAnnual,
    k401MatchPct,
    ptoDays,
    billableHoursPerWeek,
    bizExpensesAnnual,
  ]);

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Freelance &amp; Contractor Economics
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          W-2 vs. 1099 Break-Even Hourly Rate Calculator
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          A $50/hr W-2 job is never equal to a $50/hr 1099 contract. Factor in employer FICA (7.65%), health insurance, 401(k) match, unpaid PTO, and unbillable hours.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <WField label="W-2 Base Salary ($/yr)" value={w2Salary} step={2500} onChange={setW2Salary} />
          <WField label="Employer Health Value ($/yr)" value={healthBenefitAnnual} step={500} onChange={setHealthBenefitAnnual} />
          <WField label="401(k) Match (%)" value={k401MatchPct} step={0.5} onChange={setK401MatchPct} />
          <WField label="Paid PTO + Holidays (days)" value={ptoDays} step={1} onChange={setPtoDays} />
          <WField label="1099 Billable Hrs / Week" value={billableHoursPerWeek} step={1} onChange={setBillableHoursPerWeek} />
          <WField label="1099 Biz Overhead ($/yr)" value={bizExpensesAnnual} step={500} onChange={setBizExpensesAnnual} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              True W-2 Total Package
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              ${calc.totalW2Package.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
              Nominal W-2: ${calc.w2HourlyNominal}/hr
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Break-Even 1099 Rate
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-ink">
              ${calc.breakEvenHourly}/hr
            </p>
            <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
              {calc.multiplier}× nominal W-2 rate
            </p>
          </div>
          <div className="rounded-xl border border-forest/30 bg-forest/5 p-4">
            <p className="text-[11px] uppercase tracking-wider text-forest">
              Target 1099 Quote (+15%)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
              ${calc.targetHourlyWithMargin}/hr
            </p>
            <p className="mt-1 text-[11px] text-slateInk tabular-nums">
              At {calc.annualBillableHours.toLocaleString("en-US")} billable hrs/yr
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function WField({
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
