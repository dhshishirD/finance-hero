"use client";

import { useMemo, useState } from "react";
import { UsStateTaxProfile } from "@/data/usStates";

export function StateTaxExplorer({ state }: { state: UsStateTaxProfile }) {
  const [salary, setSalary] = useState<number>(95000);
  const [preTax401k, setPreTax401k] = useState<number>(10000);
  const [cashReserve, setCashReserve] = useState<number>(50000);
  const [yieldPct, setYieldPct] = useState<number>(4.5);

  const result = useMemo(() => {
    const stdDeduction = 15000;
    const federalTaxable = Math.max(0, salary - preTax401k - stdDeduction);
    // Simplified 2025/2026 Single progressive federal brackets estimate
    const federalBrackets: Array<[number, number]> = [
      [11925, 0.1],
      [48475, 0.12],
      [103350, 0.22],
      [197300, 0.24],
      [250525, 0.32],
      [626350, 0.35],
      [Infinity, 0.37],
    ];
    let fedTax = 0;
    let prev = 0;
    for (const [cap, rate] of federalBrackets) {
      if (federalTaxable <= prev) break;
      const slice = Math.min(federalTaxable, cap) - prev;
      fedTax += slice * rate;
      prev = cap;
    }

    const ssWages = Math.min(salary, 176100);
    const ficaTax = ssWages * 0.062 + salary * 0.0145;
    const stateTaxable = Math.max(0, salary - preTax401k);
    const estStateTax = stateTaxable * (state.effectiveAt100kPct / 100);
    const netTakeHome = Math.max(
      0,
      salary - preTax401k - fedTax - ficaTax - estStateTax
    );

    const grossInterest = cashReserve * (yieldPct / 100);
    const marginalFed = federalTaxable > 103350 ? 0.24 : federalTaxable > 48475 ? 0.22 : 0.12;
    const hysaAfterTax =
      grossInterest * (1 - marginalFed - state.topIncomeTaxRatePct / 100);
    const tbillAfterTax = grossInterest * (1 - marginalFed);
    const annualStateTaxSaved = Math.max(0, tbillAfterTax - hysaAfterTax);

    return {
      fedTax: Math.round(fedTax),
      ficaTax: Math.round(ficaTax),
      estStateTax: Math.round(estStateTax),
      netTakeHome: Math.round(netTakeHome),
      grossInterest: Math.round(grossInterest),
      hysaAfterTax: Math.round(hysaAfterTax),
      tbillAfterTax: Math.round(tbillAfterTax),
      annualStateTaxSaved: Math.round(annualStateTaxSaved),
    };
  }, [salary, preTax401k, cashReserve, yieldPct, state]);

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-5 sm:p-7 shadow-sm space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-xs font-medium text-slateInk">
            Annual Salary: <strong className="font-mono text-ink">${salary.toLocaleString()}</strong>
          </label>
          <input
            type="range"
            min={35000}
            max={350000}
            step={5000}
            value={salary}
            onChange={(e) => setSalary(Number(e.target.value))}
            className="mt-2 w-full accent-navy"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slateInk">
            Pre-Tax 401(k) / HSA: <strong className="font-mono text-ink">${preTax401k.toLocaleString()}</strong>
          </label>
          <input
            type="range"
            min={0}
            max={23500}
            step={500}
            value={preTax401k}
            onChange={(e) => setPreTax401k(Number(e.target.value))}
            className="mt-2 w-full accent-navy"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slateInk">
            Cash Reserve: <strong className="font-mono text-ink">${cashReserve.toLocaleString()}</strong>
          </label>
          <input
            type="range"
            min={5000}
            max={250000}
            step={5000}
            value={cashReserve}
            onChange={(e) => setCashReserve(Number(e.target.value))}
            className="mt-2 w-full accent-navy"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slateInk">
            HYSA / T-Bill Yield: <strong className="font-mono text-ink">{yieldPct.toFixed(1)}%</strong>
          </label>
          <input
            type="range"
            min={2.0}
            max={6.0}
            step={0.1}
            value={yieldPct}
            onChange={(e) => setYieldPct(Number(e.target.value))}
            className="mt-2 w-full accent-navy"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-hairline bg-alabaster p-4">
          <p className="text-[11px] uppercase tracking-wider text-mutedInk">
            Est. Net Take-Home ({state.abbr})
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-forest">
            ${result.netTakeHome.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-slateInk tabular-nums">
            ~${Math.round(result.netTakeHome / 26).toLocaleString()} bi-weekly
          </p>
        </div>

        <div className="rounded-xl border border-hairline bg-alabaster p-4">
          <p className="text-[11px] uppercase tracking-wider text-mutedInk">
            {state.name} State Tax
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-ink">
            ${result.estStateTax.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-slateInk">
            Fed: ${result.fedTax.toLocaleString()} · FICA: ${result.ficaTax.toLocaleString()}
          </p>
        </div>

        <div className="rounded-xl border border-hairline bg-alabaster p-4">
          <p className="text-[11px] uppercase tracking-wider text-mutedInk">
            HYSA After-Tax Interest
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-ink">
            ${result.hysaAfterTax.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-slateInk">
            Taxed at Fed + {state.topIncomeTaxRatePct}% {state.abbr} top rate
          </p>
        </div>

        <div className="rounded-xl border border-forest/30 bg-forest/5 p-4">
          <p className="text-[11px] uppercase tracking-wider text-forest">
            T-Bill After-Tax Interest
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-forest">
            ${result.tbillAfterTax.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] font-medium text-forest">
            Saves ${result.annualStateTaxSaved.toLocaleString()}/yr in {state.abbr} tax
          </p>
        </div>
      </div>
    </div>
  );
}
