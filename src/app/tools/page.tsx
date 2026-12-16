import { CompoundingCalculator } from "@/components/CompoundingCalculator";
import { PositionSizeCalculator } from "@/components/PositionSizeCalculator";

export const metadata = {
  title: "Financial Calculators — Finance Hero",
  description:
    "Model real inflation-adjusted compound interest and institutional position sizing with R-multiple targets.",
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
          Two foundational instruments: one for long-term compounding power,
          one for short-term survival.
        </p>
      </div>

      <CompoundingCalculator />
      <PositionSizeCalculator />
    </div>
  );
}
