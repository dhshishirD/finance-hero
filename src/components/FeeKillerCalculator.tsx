"use client";

import { useState } from "react";

export function FeeKillerCalculator() {
  const [initial, setInitial] = useState(100000);
  const [monthly, setMonthly] = useState(500);
  const [grossReturn, setGrossReturn] = useState(8.5);
  const [lowFeePct, setLowFeePct] = useState(0.03);
  const [highFeePct, setHighFeePct] = useState(1.25);
  const [years, setYears] = useState(30);

  const calcFuture = (netAnnualPct: number) => {
    const r = netAnnualPct / 100 / 12;
    let bal = initial;
    for (let m = 0; m < years * 12; m++) {
      bal = bal * (1 + r) + monthly;
    }
    return Math.round(bal);
  };

  const lowFeeBal = calcFuture(grossReturn - lowFeePct);
  const highFeeBal = calcFuture(grossReturn - highFeePct);
  const lostToFees = Math.max(0, lowFeeBal - highFeeBal);
  const pctLost = lowFeeBal > 0 ? ((lostToFees / lowFeeBal) * 100).toFixed(1) : "0";

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Cost of Ignorance Tool
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          1% Advisor &amp; Expense Ratio Fee Killer
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          See the exact dollar wealth silently transferred to management fees over your investing horizon.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <FeeField label="Starting Balance ($)" value={initial} step={5000} onChange={setInitial} />
          <FeeField label="Monthly Addition ($)" value={monthly} step={100} onChange={setMonthly} />
          <FeeField label="Gross Return (%)" value={grossReturn} step={0.5} onChange={setGrossReturn} />
          <FeeField label="Years" value={years} step={1} onChange={setYears} />
          <FeeField label="Index ETF Fee (%)" value={lowFeePct} step={0.01} onChange={setLowFeePct} />
          <FeeField label="Advisor / Active Fee (%)" value={highFeePct} step={0.05} onChange={setHighFeePct} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Low-Cost Index ({lowFeePct}%)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
              ${lowFeeBal.toLocaleString("en-US")}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              High-Fee ({highFeePct}%)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              ${highFeeBal.toLocaleString("en-US")}
            </p>
          </div>
          <div className="rounded-xl border border-crimson/30 bg-crimson/5 p-4">
            <p className="text-[11px] uppercase tracking-wider text-crimson">
              Wealth Lost to Fees
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-crimson">
              -${lostToFees.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-slateInk">
              {pctLost}% of ending nest egg
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeeField({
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
