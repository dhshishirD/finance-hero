"use client";

import { useState } from "react";

export function SocialSecurityCalculator() {
  const [fullBenefitMonthly, setFullBenefitMonthly] = useState(2600);
  const [targetLifespan, setTargetLifespan] = useState(85);

  const age62Monthly = Math.round(fullBenefitMonthly * 0.7); // -30% for 60 months early
  const age67Monthly = Math.round(fullBenefitMonthly);
  const age70Monthly = Math.round(fullBenefitMonthly * 1.24); // +8%/yr for 3 years delayed

  const yearsFrom62 = Math.max(1, targetLifespan - 62);
  const yearsFrom67 = Math.max(1, targetLifespan - 67);
  const yearsFrom70 = Math.max(1, targetLifespan - 70);

  const total62 = age62Monthly * 12 * yearsFrom62;
  const total67 = age67Monthly * 12 * yearsFrom67;
  const total70 = age70Monthly * 12 * yearsFrom70;

  return (
    <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
      <div className="border-b border-hairline pb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Social Security Timing
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
          Age 62 vs. 67 vs. 70 Breakeven Calculator
        </h2>
        <p className="mt-1 text-xs text-slateInk">
          Standard US Full Retirement Age (FRA) of 67 for those born 1960 or later.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div>
            <label className="block text-xs font-medium text-slateInk mb-1">
              Estimated Benefit at Age 67 ($/mo)
            </label>
            <input
              type="number"
              min={200}
              step={100}
              value={fullBenefitMonthly}
              onChange={(e) => setFullBenefitMonthly(Number(e.target.value))}
              className="w-full rounded-lg border border-hairline px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-medium text-slateInk mb-1">
              <span>Life Expectancy Horizon</span>
              <span className="font-mono tabular-nums text-ink">Age {targetLifespan}</span>
            </div>
            <input
              type="range"
              min={72}
              max={98}
              value={targetLifespan}
              onChange={(e) => setTargetLifespan(Number(e.target.value))}
              className="w-full accent-navy"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-8">
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Claim Early (Age 62)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-crimson">
              ${age62Monthly.toLocaleString("en-US")}/mo
            </p>
            <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
              Lifetime: ${total62.toLocaleString("en-US")}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Full Age (Age 67)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-navy">
              ${age67Monthly.toLocaleString("en-US")}/mo
            </p>
            <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
              Lifetime: ${total67.toLocaleString("en-US")}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-alabaster p-4">
            <p className="text-[11px] uppercase tracking-wider text-mutedInk">
              Delay (Age 70 · +24%)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-forest">
              ${age70Monthly.toLocaleString("en-US")}/mo
            </p>
            <p className="mt-1 text-[11px] text-mutedInk tabular-nums">
              Lifetime: ${total70.toLocaleString("en-US")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
