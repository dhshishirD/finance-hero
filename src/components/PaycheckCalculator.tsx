"use client";

import { useMemo, useState } from "react";

type FilingStatus = "single" | "married";
type PayFreq = 52 | 26 | 24 | 12;

// Progressive federal brackets (2026-era US structure)
const BRACKETS_SINGLE: [number, number][] = [
  [11925, 0.1],
  [48475, 0.12],
  [103350, 0.22],
  [197300, 0.24],
  [250525, 0.32],
  [626350, 0.35],
  [Infinity, 0.37],
];

const BRACKETS_MARRIED: [number, number][] = [
  [23850, 0.1],
  [96950, 0.12],
  [206700, 0.22],
  [394600, 0.24],
  [501050, 0.32],
  [751600, 0.35],
  [Infinity, 0.37],
];

function computeFederalTax(taxableIncome: number, status: FilingStatus): number {
  const brackets = status === "single" ? BRACKETS_SINGLE : BRACKETS_MARRIED;
  let tax = 0;
  let prev = 0;
  for (const [cap, rate] of brackets) {
    if (taxableIncome <= prev) break;
    const slice = Math.min(taxableIncome, cap) - prev;
    tax += slice * rate;
    prev = cap;
  }
  return Math.max(0, tax);
}

export function PaycheckCalculator() {
  const [annualSalary, setAnnualSalary] = useState(78000);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");
  const [payFreq, setPayFreq] = useState<PayFreq>(26);
  const [k401Pct, setK401Pct] = useState(6);
  const [hsaAnnual, setHsaAnnual] = useState(2400);
  const [stateTaxPct, setStateTaxPct] = useState(4.5);

  const breakdown = useMemo(() => {
    const grossAnnual = Math.max(0, annualSalary);
    const k401Annual = Math.min(24500, grossAnnual * (k401Pct / 100));
    const hsaValid = Math.min(4400, Math.max(0, hsaAnnual));

    // HSA via Section 125 payroll reduces both Federal and FICA wages
    const ficaWages = Math.max(0, grossAnnual - hsaValid);
    const ssCap = 176100;
    const ssTax = Math.min(ficaWages, ssCap) * 0.062;
    const medicareTax =
      ficaWages * 0.0145 + Math.max(0, ficaWages - 200000) * 0.009;
    const ficaAnnual = ssTax + medicareTax;

    const stdDeduction = filingStatus === "single" ? 15750 : 31500;
    const agi = Math.max(0, grossAnnual - k401Annual - hsaValid);
    const taxableIncome = Math.max(0, agi - stdDeduction);
    const fedAnnual = computeFederalTax(taxableIncome, filingStatus);
    const stateAnnual = agi * (Math.max(0, stateTaxPct) / 100);

    const netAnnual = Math.max(
      0,
      grossAnnual - k401Annual - hsaValid - ficaAnnual - fedAnnual - stateAnnual
    );

    const perCheck = (n: number) => Math.round(n / payFreq);
    const effectiveFedPct =
      grossAnnual > 0 ? Number(((fedAnnual / grossAnnual) * 100).toFixed(1)) : 0;

    return {
      grossCheck: perCheck(grossAnnual),
      k401Check: perCheck(k401Annual),
      hsaCheck: perCheck(hsaValid),
      ficaCheck: perCheck(ficaAnnual),
      fedCheck: perCheck(fedAnnual),
      stateCheck: perCheck(stateAnnual),
      netCheck: perCheck(netAnnual),
      netAnnual: Math.round(netAnnual),
      k401Annual: Math.round(k401Annual),
      effectiveFedPct,
      netPct: grossAnnual > 0 ? (netAnnual / grossAnnual) * 100 : 0,
      savingsPct:
        grossAnnual > 0 ? ((k401Annual + hsaValid) / grossAnnual) * 100 : 0,
      taxPct:
        grossAnnual > 0
          ? ((ficaAnnual + fedAnnual + stateAnnual) / grossAnnual) * 100
          : 0,
    };
  }, [annualSalary, filingStatus, payFreq, k401Pct, hsaAnnual, stateTaxPct]);

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Official Document Companion Tool
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          US Paycheck &amp; W-4 Take-Home Estimator
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          Models pre-tax 401(k) &amp; HSA deductions, FICA (6.2% + 1.45%),
          progressive federal brackets, and state tax per paycheck.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Annual Gross Salary ($)
            </label>
            <input
              type="number"
              min={0}
              step={1000}
              value={annualSalary}
              onChange={(e) => setAnnualSalary(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Filing Status
            </label>
            <select
              value={filingStatus}
              onChange={(e) => setFilingStatus(e.target.value as FilingStatus)}
              className="w-full rounded-lg border border-hairline bg-paper px-3 py-2 text-sm focus:border-navy focus:outline-none"
            >
              <option value="single">Single</option>
              <option value="married">Married Filing Jointly</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Pay Frequency
            </label>
            <select
              value={payFreq}
              onChange={(e) => setPayFreq(Number(e.target.value) as PayFreq)}
              className="w-full rounded-lg border border-hairline bg-paper px-3 py-2 text-sm focus:border-navy focus:outline-none"
            >
              <option value={26}>Bi-Weekly (26/yr)</option>
              <option value={24}>Semi-Monthly (24/yr)</option>
              <option value={12}>Monthly (12/yr)</option>
              <option value={52}>Weekly (52/yr)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Pre-Tax 401(k) (%)
            </label>
            <input
              type="number"
              min={0}
              max={50}
              step={1}
              value={k401Pct}
              onChange={(e) => setK401Pct(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Annual HSA ($/yr)
            </label>
            <input
              type="number"
              min={0}
              max={8750}
              step={100}
              value={hsaAnnual}
              onChange={(e) => setHsaAnnual(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Est. State Tax (%)
            </label>
            <input
              type="number"
              min={0}
              max={14}
              step={0.25}
              value={stateTaxPct}
              onChange={(e) => setStateTaxPct(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Net Take-Home / Check
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
                ${breakdown.netCheck.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
                ${breakdown.netAnnual.toLocaleString("en-US")}/year
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Effective Federal Rate
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
                {breakdown.effectiveFedPct}%
              </p>
              <p className="mt-1 text-[11px] text-mutedInk">
                After std. deduction
              </p>
            </div>
            <div className="rounded-xl border border-hairline bg-alabaster p-4">
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                Pre-Tax Wealth / Yr
              </p>
              <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-ink">
                ${(breakdown.k401Annual + hsaAnnual).toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-[11px] text-mutedInk">
                401(k) + HSA saved
              </p>
            </div>
          </div>

          {/* Visual Stacked Paycheck Bar */}
          <div className="space-y-2 rounded-xl border border-hairline bg-alabaster p-4">
            <div className="flex h-4 w-full overflow-hidden rounded-full bg-paper border border-hairline">
              <div
                style={{ width: `${breakdown.netPct}%` }}
                className="bg-forest"
                title="Net Take-Home"
              />
              <div
                style={{ width: `${breakdown.savingsPct}%` }}
                className="bg-brass"
                title="Pre-Tax 401k & HSA"
              />
              <div
                style={{ width: `${breakdown.taxPct}%` }}
                className="bg-navy"
                title="Taxes (Federal + FICA + State)"
              />
            </div>
            <div className="flex flex-wrap gap-4 text-[11px] text-slateInk">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-forest inline-block" /> Take-Home ({breakdown.netPct.toFixed(0)}%)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-brass inline-block" /> Pre-Tax Savings ({breakdown.savingsPct.toFixed(0)}%)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-navy inline-block" /> Total Taxes ({breakdown.taxPct.toFixed(0)}%)
              </span>
            </div>
          </div>

          {/* Per-Check Line Item Table */}
          <div className="overflow-x-auto rounded-xl border border-hairline">
            <table className="w-full text-left text-xs">
              <thead className="bg-alabaster text-mutedInk uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-2">Paystub Line Item</th>
                  <th className="px-4 py-2 text-right">Per Paycheck</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline font-mono tabular-nums">
                <tr>
                  <td className="px-4 py-2 font-sans text-ink">Gross Pay</td>
                  <td className="px-4 py-2 text-right text-ink">${breakdown.grossCheck.toLocaleString("en-US")}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-sans text-slateInk">Pre-Tax 401(k) + HSA</td>
                  <td className="px-4 py-2 text-right text-brass">-${(breakdown.k401Check + breakdown.hsaCheck).toLocaleString("en-US")}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-sans text-slateInk">FICA (Social Security + Medicare)</td>
                  <td className="px-4 py-2 text-right text-crimson">-${breakdown.ficaCheck.toLocaleString("en-US")}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-sans text-slateInk">Federal Income Tax (Est.)</td>
                  <td className="px-4 py-2 text-right text-crimson">-${breakdown.fedCheck.toLocaleString("en-US")}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-sans text-slateInk">State Income Tax (Est.)</td>
                  <td className="px-4 py-2 text-right text-crimson">-${breakdown.stateCheck.toLocaleString("en-US")}</td>
                </tr>
                <tr className="bg-alabaster font-semibold">
                  <td className="px-4 py-2 font-sans text-forest">Net Direct Deposit</td>
                  <td className="px-4 py-2 text-right text-forest">${breakdown.netCheck.toLocaleString("en-US")}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
