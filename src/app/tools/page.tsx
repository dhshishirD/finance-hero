import Link from "next/link";
import { TOOL_GUIDES } from "@/data/toolGuides";
import { CompoundingCalculator } from "@/components/CompoundingCalculator";
import { PositionSizeCalculator } from "@/components/PositionSizeCalculator";
import { RetirementPlanner } from "@/components/RetirementPlanner";
import { RmdCalculator } from "@/components/RmdCalculator";
import { DividendCalculator } from "@/components/DividendCalculator";
import { SocialSecurityCalculator } from "@/components/SocialSecurityCalculator";
import { RothVsTraditionalCalculator } from "@/components/RothVsTraditionalCalculator";
import { DebtVsInvestCalculator } from "@/components/DebtVsInvestCalculator";
import { FeeKillerCalculator } from "@/components/FeeKillerCalculator";
import { PaycheckCalculator } from "@/components/PaycheckCalculator";
import { TaxBracketCalculator } from "@/components/TaxBracketCalculator";
import { SequenceRiskCalculator } from "@/components/SequenceRiskCalculator";
import { KellyCalculator } from "@/components/KellyCalculator";
import { DebtAvalancheCalculator } from "@/components/DebtAvalancheCalculator";
import { RentVsBuyCalculator } from "@/components/RentVsBuyCalculator";
import { W2Vs1099Calculator } from "@/components/W2Vs1099Calculator";
import { RsuTaxCalculator } from "@/components/RsuTaxCalculator";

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
        <div className="mt-4 flex flex-wrap gap-2">
          {TOOL_GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/tools/${g.slug}`}
              className="rounded-lg border border-hairline bg-alabaster px-3 py-1.5 text-xs font-medium text-navy hover:border-navy"
            >
              {g.title}
            </Link>
          ))}
        </div>
      </div>

      <CompoundingCalculator />
      <PaycheckCalculator />
      <TaxBracketCalculator />
      <RetirementPlanner />
      <RmdCalculator />
      <DividendCalculator />
      <SocialSecurityCalculator />
      <RothVsTraditionalCalculator />
      <DebtVsInvestCalculator />
      <DebtAvalancheCalculator />
      <RentVsBuyCalculator />
      <W2Vs1099Calculator />
      <RsuTaxCalculator />
      <FeeKillerCalculator />
      <SequenceRiskCalculator />
      <KellyCalculator />
      <PositionSizeCalculator />
    </div>
  );
}
