"use client";

import { useMemo, useState } from "react";

interface DebtItem {
  id: string;
  name: string;
  balance: number;
  apr: number;
  minPay: number;
}

const DEFAULT_DEBTS: DebtItem[] = [
  { id: "d1", name: "Credit Card A", balance: 6500, apr: 24.99, minPay: 195 },
  { id: "d2", name: "Auto Loan", balance: 14000, apr: 7.5, minPay: 340 },
  { id: "d3", name: "Student Loan", balance: 9500, apr: 5.5, minPay: 115 },
];

function simulatePayoff(
  debts: DebtItem[],
  extraMonthly: number,
  strategy: "avalanche" | "snowball"
): { months: number; totalInterest: number } {
  const active = debts
    .filter((d) => d.balance > 0 && d.minPay > 0)
    .map((d) => ({ ...d }));

  if (active.length === 0) return { months: 0, totalInterest: 0 };

  let months = 0;
  let totalInterest = 0;
  const maxMonths = 480;

  while (active.some((d) => d.balance > 0.01) && months < maxMonths) {
    months++;
    let extraPool = Math.max(0, extraMonthly);

    // Accrue monthly interest and pay minimums
    for (const d of active) {
      if (d.balance <= 0) {
        extraPool += d.minPay;
        continue;
      }
      const interest = d.balance * (d.apr / 100 / 12);
      totalInterest += interest;
      d.balance += interest;

      const pay = Math.min(d.balance, d.minPay);
      d.balance -= pay;
      if (d.balance <= 0.01) {
        extraPool += d.minPay - pay;
        d.balance = 0;
      }
    }

    // Apply extra pool by chosen priority
    const remaining = active.filter((d) => d.balance > 0.01);
    remaining.sort((a, b) =>
      strategy === "avalanche" ? b.apr - a.apr : a.balance - b.balance
    );

    for (const target of remaining) {
      if (extraPool <= 0) break;
      const pay = Math.min(target.balance, extraPool);
      target.balance -= pay;
      extraPool -= pay;
      if (target.balance <= 0.01) target.balance = 0;
    }
  }

  return { months, totalInterest: Math.round(totalInterest) };
}

export function DebtAvalancheCalculator() {
  const [debts, setDebts] = useState<DebtItem[]>(DEFAULT_DEBTS);
  const [extraMonthly, setExtraMonthly] = useState(350);

  const updateDebt = (
    id: string,
    field: keyof Omit<DebtItem, "id">,
    val: string | number
  ) => {
    setDebts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, [field]: val } : d))
    );
  };

  const results = useMemo(() => {
    const avalanche = simulatePayoff(debts, extraMonthly, "avalanche");
    const snowball = simulatePayoff(debts, extraMonthly, "snowball");
    const minOnly = simulatePayoff(debts, 0, "avalanche");

    return {
      avalanche,
      snowball,
      minOnly,
      interestSavedAvalancheVsSnowball: Math.max(
        0,
        snowball.totalInterest - avalanche.totalInterest
      ),
      interestSavedVsMinOnly: Math.max(
        0,
        minOnly.totalInterest - avalanche.totalInterest
      ),
      monthsSavedVsMinOnly: Math.max(0, minOnly.months - avalanche.months),
    };
  }, [debts, extraMonthly]);

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Debt Elimination Engine
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          Debt Avalanche vs. Debt Snowball Calculator
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          Compare Avalanche (highest APR first) vs. Snowball (smallest balance first) across your exact balances and extra monthly payment.
        </p>
      </div>

      <div className="mt-6 space-y-6">
        <div className="overflow-x-auto rounded-xl border border-hairline">
          <table className="w-full text-left text-xs">
            <thead className="bg-alabaster text-mutedInk uppercase tracking-wider">
              <tr>
                <th className="px-3 py-2.5">Debt Name</th>
                <th className="px-3 py-2.5">Balance ($)</th>
                <th className="px-3 py-2.5">APR (%)</th>
                <th className="px-3 py-2.5">Min Payment ($/mo)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {debts.map((d) => (
                <tr key={d.id}>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={d.name}
                      onChange={(e) => updateDebt(d.id, "name", e.target.value)}
                      className="w-full min-w-[110px] rounded border border-hairline px-2 py-1 text-xs text-ink focus:border-navy focus:outline-none"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min={0}
                      step={100}
                      value={d.balance}
                      onChange={(e) => updateDebt(d.id, "balance", Number(e.target.value))}
                      className="w-full min-w-[90px] rounded border border-hairline px-2 py-1 font-mono text-xs tabular-nums focus:border-navy focus:outline-none"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min={0}
                      step={0.25}
                      value={d.apr}
                      onChange={(e) => updateDebt(d.id, "apr", Number(e.target.value))}
                      className="w-full min-w-[75px] rounded border border-hairline px-2 py-1 font-mono text-xs tabular-nums focus:border-navy focus:outline-none"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min={0}
                      step={10}
                      value={d.minPay}
                      onChange={(e) => updateDebt(d.id, "minPay", Number(e.target.value))}
                      className="w-full min-w-[85px] rounded border border-hairline px-2 py-1 font-mono text-xs tabular-nums focus:border-navy focus:outline-none"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="text-xs font-medium text-slateInk">
            Extra Monthly Payment Applied ($/mo):
          </label>
          <input
            type="number"
            min={0}
            step={25}
            value={extraMonthly}
            onChange={(e) => setExtraMonthly(Number(e.target.value))}
            className="w-32 rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-forest/30 bg-forest/5 p-4">
            <p className="text-[11px] uppercase tracking-wider text-forest">
              Avalanche (Highest APR First)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-ink">
              {results.avalanche.months} months
            </p>
            <p className="mt-1 text-[11px] text-slateInk tabular-nums">
              Total Interest: ${results.avalanche.totalInterest.toLocaleString("en-US")}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Snowball (Smallest Balance First)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              {results.snowball.months} months
            </p>
            <p className="mt-1 text-[11px] text-slateInk tabular-nums">
              Total Interest: ${results.snowball.totalInterest.toLocaleString("en-US")}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Saved vs. Minimums Only
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
              ${results.interestSavedVsMinOnly.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-slateInk tabular-nums">
              {results.monthsSavedVsMinOnly} months faster ({results.interestSavedAvalancheVsSnowball > 0 ? `$${results.interestSavedAvalancheVsSnowball} Avalanche edge` : "Tied"})
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
