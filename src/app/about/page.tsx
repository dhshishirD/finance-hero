export const metadata = {
  title: "Philosophy & Disclaimer — Finance Hero",
  description:
    "Editorial standards, simulation methodology, and educational disclaimer for Finance Hero.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-6 py-12">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Editorial Charter
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Free knowledge. Real mechanics. Zero hype.
        </h1>
      </div>

      <section className="space-y-3 text-sm leading-relaxed text-slateInk">
        <p>
          <strong className="text-ink">Finance Hero</strong> exists for one
          purpose: to make institutional-grade financial arithmetic and risk
          discipline accessible to anyone, without selling courses, signals, or
          get-rich-quick illusions.
        </p>
        <p>
          Our Trading Practice Lab runs a deterministic client-side order
          engine with Market, Limit, Stop, and OCO Bracket orders, configurable
          slippage, and quantitative performance grading (Win Rate, Profit
          Factor, Expectancy, and Maximum Drawdown).
        </p>
      </section>

      <section className="rounded-2xl border border-hairline bg-alabaster p-6 space-y-2">
        <h2 className="font-serif text-lg font-medium text-ink">
          Educational &amp; Simulation Disclaimer
        </h2>
        <p className="text-xs leading-relaxed text-slateInk">
          All content, calculators, and trading simulations on Finance Hero are
          provided strictly for educational and informational purposes. Nothing
          on this website constitutes personalized investment, legal, or tax
          advice, nor a solicitation to buy or sell any security. Past
          performance and simulated trading results do not guarantee future
          returns.
        </p>
      </section>
    </div>
  );
}
