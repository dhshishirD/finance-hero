import Link from "next/link";
import { ArrowRight, LineChart, Calculator, BookOpen, ScrollText } from "lucide-react";
import { COMPENDIUM_ENTRIES } from "@/data/compendium";
import { FINANCE_STORIES } from "@/data/stories";
import { TOOL_GUIDES } from "@/data/toolGuides";

const FEATURED_GUIDE_SLUGS = [
  "asymmetry-of-drawdown",
  "how-to-read-us-paystub",
  "us-dollar-waterfall",
  "how-to-invest-in-sp500",
];

const FEATURED_TOOL_SLUGS = [
  "sequence-risk-calculator",
  "rsu-tax-calculator",
  "rent-vs-buy-calculator",
  "paycheck-calculator",
  "fee-killer-calculator",
  "kelly-criterion-calculator",
];

export default function HomePage() {
  const featuredGuides = FEATURED_GUIDE_SLUGS.map((slug) =>
    COMPENDIUM_ENTRIES.find((e) => e.slug === slug)
  ).filter((e): e is NonNullable<typeof e> => Boolean(e));

  const featuredTools = FEATURED_TOOL_SLUGS.map((slug) =>
    TOOL_GUIDES.find((t) => t.slug === slug)
  ).filter((t): t is NonNullable<typeof t> => Boolean(t));

  const featuredStories = FINANCE_STORIES.slice(1, 3); // Graham & Livermore

  return (
    <div>
      {/* Split Hero — Institutional Light Mode + Animated Archival Curve */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="fh-fade-up lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-widest text-brass">
              Classical Knowledge Hub &amp; Trading Practice Lab
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-ink sm:text-6xl leading-[1.08]">
              Master the mechanics of wealth. Practice without risk.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slateInk sm:text-lg">
              {COMPENDIUM_ENTRIES.length} visual US finance guides,{" "}
              {TOOL_GUIDES.length} institutional calculators, and a zero-signup{" "}
              Live + Historical Trading Lab. No courses sold. No noise.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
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
                Explore {TOOL_GUIDES.length} Calculators
              </Link>
            </div>
          </div>

          {/* Animated Archival Compounding Curve */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-hairline bg-alabaster p-6">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-mutedInk mb-3">
                <span>Archival Law · Uninterrupted Compounding</span>
                <span className="font-mono text-forest">30-Year Curve</span>
              </div>
              <svg viewBox="0 0 420 220" className="w-full h-auto">
                <defs>
                  <pattern id="heroGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#E5E2DC" strokeWidth="0.7" />
                  </pattern>
                </defs>
                <rect width="420" height="220" rx="8" fill="#FFFFFF" />
                <rect width="420" height="220" rx="8" fill="url(#heroGrid)" opacity="0.7" />

                {/* Linear baseline */}
                <path
                  d="M 32 186 L 388 128"
                  fill="none"
                  stroke="#9A7B3E"
                  strokeWidth="1.6"
                  strokeDasharray="5 4"
                />

                {/* Animated Exponential Curve */}
                <path
                  d="M 32 186 Q 210 176, 388 30"
                  fill="none"
                  stroke="#0F2537"
                  strokeWidth="2.8"
                  className="fh-draw-curve"
                />

                <circle cx="388" cy="30" r="5" fill="#1B6B4A" className="fh-beacon" />
                <text x="382" y="21" textAnchor="end" fontSize="10" fill="#1B6B4A" fontWeight="600">
                  80% arrives in final third
                </text>
                <text x="32" y="205" fontSize="10" fill="#767670">Year 0</text>
                <text x="210" y="205" textAnchor="middle" fontSize="10" fill="#767670">Inflection</text>
                <text x="388" y="205" textAnchor="end" fontSize="10" fill="#767670">Year 30</text>
              </svg>
              <p className="mt-3 text-xs text-slateInk leading-relaxed">
                Every guide and calculator on Finance Hero is built to protect
                your capital from fees, taxes, and drawdowns so compounding
                never resets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Authority Strip */}
      <section className="border-y border-hairline bg-alabaster">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-hairline px-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <Link href="/simulator" className="group py-8 lg:pr-6">
            <LineChart className="h-5 w-5 text-navy" />
            <h2 className="mt-3 font-serif text-lg font-medium text-ink group-hover:text-navy">
              1. Live &amp; Replay Lab
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slateInk">
              Trade real US tickers or 8 historical crash regimes with OCO stops,
              Risk Coach, and Behavioral Diagnostics.
            </p>
          </Link>

          <Link href="/tools" className="group py-8 lg:px-6">
            <Calculator className="h-5 w-5 text-navy" />
            <h2 className="mt-3 font-serif text-lg font-medium text-ink group-hover:text-navy">
              2. {TOOL_GUIDES.length} Calculators
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slateInk">
              Monte Carlo retirement, RSU 22% tax gap, Rent vs. Buy, Paycheck
              estimator, 1% Fee Killer, and Kelly Criterion.
            </p>
          </Link>

          <Link href="/learn" className="group py-8 lg:px-6">
            <BookOpen className="h-5 w-5 text-navy" />
            <h2 className="mt-3 font-serif text-lg font-medium text-ink group-hover:text-navy">
              3. {COMPENDIUM_ENTRIES.length}-Guide Academy
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slateInk">
              Line-by-line US documents (W-2, W-4, 1099-B, 10-K) and timeless
              investing laws backed by .gov &amp; academic sources.
            </p>
          </Link>

          <Link href="/stories" className="group py-8 lg:pl-6">
            <ScrollText className="h-5 w-5 text-navy" />
            <h2 className="mt-3 font-serif text-lg font-medium text-ink group-hover:text-navy">
              4. Chronicles
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slateInk">
              True stories of wipeouts, firings, and comebacks from Babylon to
              Graham, Livermore, and Bogle.
            </p>
          </Link>
        </div>
      </section>

      {/* Featured Institutional Calculators */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <div className="flex items-end justify-between border-b border-hairline pb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-brass">
              Decision Engines
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
              Six instruments used before major money decisions
            </h2>
          </div>
          <Link href="/tools" className="text-xs font-medium text-navy hover:underline">
            All {TOOL_GUIDES.length} tools →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="fh-card-lift group rounded-xl border border-hairline bg-paper p-5 hover:border-navy"
            >
              <p className="text-[11px] uppercase tracking-wider text-brass">
                {tool.eyebrow}
              </p>
              <h3 className="mt-1.5 font-serif text-lg font-medium text-ink group-hover:text-navy">
                {tool.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slateInk line-clamp-2">
                {tool.intro}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Curated 4 Essential Guides + 2 Chronicles */}
      <section className="mx-auto max-w-6xl px-6 py-16 space-y-14">
        <div>
          <div className="flex items-end justify-between border-b border-hairline pb-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-brass">
                Essential Reading
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
                Four foundational guides to start with
              </h2>
            </div>
            <Link href="/learn" className="text-xs font-medium text-navy hover:underline">
              Browse all {COMPENDIUM_ENTRIES.length} →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {featuredGuides.map((item) => (
              <Link
                key={item.slug}
                href={`/learn/${item.slug}`}
                className="fh-card-lift group rounded-xl border border-hairline bg-paper p-6 hover:border-navy"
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
        </div>

        <div>
          <div className="flex items-end justify-between border-b border-hairline pb-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-brass">
                From the Chronicles
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
                How masters survived drawdowns and rebuilt
              </h2>
            </div>
            <Link href="/stories" className="text-xs font-medium text-navy hover:underline">
              All {FINANCE_STORIES.length} stories →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {featuredStories.map((story) => (
              <Link
                key={story.slug}
                href={`/stories/${story.slug}`}
                className="fh-card-lift group rounded-xl border border-hairline bg-alabaster p-6 hover:border-navy"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-brass">
                  {story.era}
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-ink group-hover:text-navy">
                  {story.title}
                </h3>
                <p className="mt-1.5 text-sm text-slateInk">{story.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
