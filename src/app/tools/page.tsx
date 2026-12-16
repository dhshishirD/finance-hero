import { CompoundingCalculator } from "@/components/CompoundingCalculator";
import { PositionSizeCalculator } from "@/components/PositionSizeCalculator";
import { RetirementPlanner } from "@/components/RetirementPlanner";
import { RmdCalculator } from "@/components/RmdCalculator";
import { DividendCalculator } from "@/components/DividendCalculator";

export const metadata = {
  title: "Financial Calculators, RMD & Retirement Planner — Finance Hero",
  description:
    "Model inflation-adjusted compound interest, 401(k) & Roth IRA retirement income, IRS RMD withdrawals, dividend yield-on-cost, and position sizing.",
};

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Quantitative Tools
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          See the math before you commit capital.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slateInk">
          Five foundational instruments: compounding, 401(k)/Roth IRA retirement
          planning, IRS Required Minimum Distributions, dividend cash flow, and
          institutional position sizing.
        </p>
      </div>

      <CompoundingCalculator />
      <RetirementPlanner />
      <RmdCalculator />
      <DividendCalculator />
      <PositionSizeCalculator />
    </div>
  );
}
