"use client";

import { useState } from "react";

export function PositionSizeCalculator() {
  const [accountSize, setAccountSize] = useState(100000);
  const [riskPct, setRiskPct] = useState(1);
  const [entryPrice, setEntryPrice] = useState(150);
  const [stopPrice, setStopPrice] = useState(144);

  const riskDollars = Math.max(0, accountSize * (riskPct / 100));
  const stopDistance = Math.abs(entryPrice - stopPrice);
  const shares = stopDistance > 0 ? Math.floor(riskDollars / stopDistance) : 0;
  const positionValue = shares * entryPrice;
  const direction = entryPrice >= stopPrice ? "LONG" : "SHORT";
  const sign = direction === "LONG" ? 1 : -1;

  const target1R = entryPrice + sign * stopDistance;
  const target2R = entryPrice + sign * stopDistance * 2;
  const target3R = entryPrice + sign * stopDistance * 3;

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Risk Architecture
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          Position Sizing &amp; R-Multiple Targets
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          Amateurs ask how much they can make. Professionals ask how much they can lose before the thesis breaks.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Account Equity ($)
            </label>
            <input
              type="number"
              value={accountSize}
              onChange={(e) => setAccountSize(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Risk Per Trade (%)
            </label>
            <input
              type="number"
              step="0.25"
              value={riskPct}
              onChange={(e) => setRiskPct(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Entry Price ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={entryPrice}
              onChange={(e) => setEntryPrice(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Stop-Loss Price ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={stopPrice}
              onChange={(e) => setStopPrice(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Exact Size ({direction})
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              {shares.toLocaleString("en-US")} sh
            </p>
            <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
              ${positionValue.toLocaleString("en-US", { maximumFractionDigits: 0 })} exposure
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Max Dollar Risk (1R)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-crimson">
              -${riskDollars.toFixed(0)}
            </p>
            <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
              ${stopDistance.toFixed(2)} / share stop
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4 col-span-2 sm:col-span-1">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Profit Targets
            </p>
            <div className="mt-1 space-y-0.5 font-mono text-xs tabular-nums text-forest">
              <p>1R: ${target1R.toFixed(2)}</p>
              <p>2R: ${target2R.toFixed(2)}</p>
              <p>3R: ${target3R.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
