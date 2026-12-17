import type { Metadata } from "next";
import Link from "next/link";
import { US_STATES } from "@/data/usStates";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "50-State US Paycheck & Treasury Bill Tax Guide — Finance Hero",
  description:
    "Compare state income tax rates, estimated take-home pay, and how US Treasury Bills save state tax across all 50 states plus Washington, D.C.",
  alternates: { canonical: "/states" },
};

export default function StatesDirectoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          50-State Tax &amp; Yield Directory
        </p>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-5xl">
          Paycheck &amp; T-Bill Tax Advantage by US State
        </h1>
        <p className="text-base text-slateInk">
          Select any state to calculate estimated Federal, FICA, and State take-home pay—and see how much state income tax US Treasury Bills save compared to a High-Yield Savings Account.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {US_STATES.map((st) => (
          <Link
            key={st.slug}
            href={`/states/${st.slug}`}
            className="fh-card-lift group rounded-xl border border-hairline bg-paper p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg font-medium text-ink group-hover:text-navy">
                  {st.name} ({st.abbr})
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                    st.topIncomeTaxRatePct === 0
                      ? "bg-forest/10 text-forest"
                      : "bg-alabaster text-navy border border-hairline"
                  }`}
                >
                  {st.topIncomeTaxRatePct === 0
                    ? "0% State Tax"
                    : `Up to ${st.topIncomeTaxRatePct}%`}
                </span>
              </div>
              <p className="mt-1 text-[11px] uppercase tracking-wider text-mutedInk">
                {st.taxStructure}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slateInk">
                {st.highlight}
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-navy">
              Open {st.abbr} Calculator <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
