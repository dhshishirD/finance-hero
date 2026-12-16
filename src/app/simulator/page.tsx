import { TradingLab } from "@/components/TradingLab";

export const metadata = {
  title: "Trading Practice Lab — Finance Hero",
  description:
    "Practice risk management, order types, and historical market regimes in a deterministic, light-mode trading simulator.",
};

export default function SimulatorPage({
  searchParams,
}: {
  searchParams: { regime?: string };
}) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Trading Practice Lab
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Experience 100 market days without risking a dollar.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slateInk">
          Markets punish hesitation and reward discipline. Step through real
          crisis and breakout regimes with $100,000 in virtual capital, real
          stop-loss brackets, and automated performance grading.
        </p>
      </div>

      <TradingLab initialRegimeId={searchParams.regime} />
    </div>
  );
}
