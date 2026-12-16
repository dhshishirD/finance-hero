import Link from "next/link";
import { ArrowRight, LineChart, Calculator, BookOpen } from "lucide-react";
import { COMPENDIUM_ENTRIES } from "@/data/compendium";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section — Profound Whitespace, Google Clarity */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-widest text-brass">
            Classical Knowledge Hub &amp; Trading Lab
          </p>
          <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-ink sm:text-6xl leading-[1.08]">
            Master the mechanics of wealth. Practice without risk.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slateInk sm:text-lg">
            Timeless financial laws distilled into visual models, real
            compounding math, and a deterministic $100,000 trading simulator.
            No courses sold. No noise.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/simulator"
              className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-medium text-white transition hover:bg-navy/90"
            >
              Open Trading Lab
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-paper px-5 py-3 text-sm font-medium text-ink transition hover:bg-alabaster"
            >
              Compounding Calculator
            </Link>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="border-y border-hairline bg-alabaster">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-hairline px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
          <Link href="/simulator" className="group py-10 md:pr-8">
            <LineChart className="h-5 w-5 text-navy" />
            <h2 className="mt-4 font-serif text-xl font-medium text-ink group-hover:text-navy">
              1. Trading Practice Lab
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slateInk">
              Execute Market, Limit, Stop, and OCO Bracket orders across
              historical crisis and breakout regimes with $100k virtual
              capital.
            </p>
          </Link>

          <Link href="/tools" className="group py-10 md:px-8">
            <Calculator className="h-5 w-5 text-navy" />
            <h2 className="mt-4 font-serif text-xl font-medium text-ink group-hover:text-navy">
              2. Capital Calculators
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slateInk">
              Compare nominal vs. inflation-adjusted compounding and compute
              exact share sizing before entering any trade.
            </p>
          </Link>

          <Link href="/learn" className="group py-10 md:pl-8">
            <BookOpen className="h-5 w-5 text-navy" />
            <h2 className="mt-4 font-serif text-xl font-medium text-ink group-hover:text-navy">
              3. Classical Compendium
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slateInk">
              Visual breakdowns of the core laws from Graham, Livermore, and
              modern behavioral finance — linked straight to practice.
            </p>
          </Link>
        </div>
      </section>

      {/* Featured Visual Monographs */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between border-b border-hairline pb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-brass">
              Essential Reading
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
              Four laws every serious market participant learns
            </h2>
          </div>
          <Link
            href="/learn"
            className="text-xs font-medium text-navy hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {COMPENDIUM_ENTRIES.map((item) => (
            <Link
              key={item.slug}
              href={`/learn/${item.slug}`}
              className="group rounded-xl border border-hairline bg-paper p-6 transition hover:border-navy"
            >
              <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                {item.sourceTradition}
              </p>
              <h3 className="mt-2 font-serif text-xl font-medium text-ink group-hover:text-navy">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-slateInk">{item.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
