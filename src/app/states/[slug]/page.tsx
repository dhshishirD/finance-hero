import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { US_STATES, getStateBySlug } from "@/data/usStates";
import { StateTaxExplorer } from "@/components/StateTaxExplorer";
import { SITE_URL } from "@/lib/site";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return US_STATES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const st = getStateBySlug(params.slug);
  if (!st) return { title: "State Tax Guide — Finance Hero" };
  return {
    title: `${st.name} (${st.abbr}) Paycheck & T-Bill Tax Calculator — Finance Hero`,
    description: `Estimate your ${st.name} take-home paycheck after Federal, FICA, and ${st.abbr} state taxes, and compare High-Yield Savings Accounts vs. state-tax-exempt US Treasury Bills.`,
    alternates: { canonical: `/states/${st.slug}` },
  };
}

export default function StateDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const st = getStateBySlug(params.slug);
  if (!st) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${st.name} Paycheck & T-Bill Tax Calculator`,
    url: `${SITE_URL}/states/${st.slug}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-3">
        <Link
          href="/states"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-navy hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All 50 States &amp; D.C.
        </Link>
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          {st.taxStructure} · Top State Rate: {st.topIncomeTaxRatePct}%
        </p>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-5xl">
          {st.name} ({st.abbr}) Paycheck &amp; T-Bill Tax Guide
        </h1>
        <p className="max-w-3xl text-base text-slateInk">{st.highlight}</p>
      </div>

      <StateTaxExplorer state={st} />

      <section className="rounded-2xl border border-hairline bg-alabaster p-6 space-y-3">
        <h2 className="font-serif text-xl font-medium text-ink">
          Why US Treasury Bills Matter in {st.name}
        </h2>
        <p className="text-sm leading-relaxed text-slateInk">
          Under federal law (31 U.S.C. § 3124), interest earned on direct U.S. Treasury Bills, Notes, and Bonds is{" "}
          <strong className="text-ink">exempt from all state and local income taxes</strong>.{" "}
          {st.topIncomeTaxRatePct === 0
            ? `Because ${st.name} already levies 0% state income tax on wages and interest, T-Bills and High-Yield Savings Accounts receive identical state tax treatment here—so compare strictly on headline APY and FDIC/Treasury backing.`
            : `In ${st.name} (where top state income tax reaches ${st.topIncomeTaxRatePct}%), switching cash reserves from a High-Yield Savings Account or CD into 4-week or 13-week Treasury Bills legally eliminates the ${st.abbr} tax drag on your interest.`}
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/tools/paycheck-calculator"
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-medium text-white hover:bg-navy/90"
          >
            Full US Paycheck Calculator <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/simulator"
            className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-paper px-4 py-2 text-xs font-medium text-navy hover:border-navy"
          >
            Practice in Trading Lab <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
