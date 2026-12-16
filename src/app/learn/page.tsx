import { AcademyHub } from "@/components/AcademyHub";

export const metadata = {
  title: "4-Stage Zero-to-Hero Academy & Compendium — Finance Hero",
  description:
    "Structured 4-stage US financial academy: Survival & Foundation, The American System, Wealth & Investing, and Trading Mastery with visual models.",
};

export default function LearnIndexPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-12">
      <div className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          4-Stage Zero-to-Hero Academy
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Timeless financial laws &amp; US systems, stripped of noise.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slateInk">
          Progress from foundational cash flow and official US documents
          (paystubs, 10-Ks, T-Bills, Dollar Waterfall) to institutional
          investing and risk-managed trading—each with a visual cover,
          interactive diagram, worked dollar math, and Trading Lab scenario.
        </p>
      </div>

      <AcademyHub />
    </div>
  );
}
