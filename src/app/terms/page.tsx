export const metadata = {
  title: "Terms of Use — Finance Hero",
  description:
    "Terms of use and educational simulation notice for Finance Hero.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-6 py-12">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Legal &amp; Trust
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
          Terms of Use
        </h1>
        <p className="mt-2 text-xs text-mutedInk">Last updated: December 2026</p>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-slateInk">
        <p>
          <strong className="text-ink">1. Educational Purpose Only:</strong> All
          essays, visual diagrams, calculators, and simulated trading results on
          Finance Hero are strictly educational. Nothing constitutes personalized
          investment, legal, or tax advice.
        </p>
        <p>
          <strong className="text-ink">2. Simulation Limitations:</strong> The
          Trading Practice Lab uses deterministic bar-level simulation with virtual
          capital. Simulated performance does not reflect live exchange liquidity,
          taxes, or emotional execution risk in real-money accounts.
        </p>
        <p>
          <strong className="text-ink">3. No Warranties:</strong> Content and tools
          are provided “as is” without warranty of any kind. Always verify figures
          and consult a licensed fiduciary before making real financial decisions.
        </p>
      </div>
    </div>
  );
}
