import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TOOL_GUIDES, getToolGuide } from "@/data/toolGuides";
import { CompoundingCalculator } from "@/components/CompoundingCalculator";
import { RetirementPlanner } from "@/components/RetirementPlanner";
import { RmdCalculator } from "@/components/RmdCalculator";
import { DividendCalculator } from "@/components/DividendCalculator";
import { PositionSizeCalculator } from "@/components/PositionSizeCalculator";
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
import { SITE_URL } from "@/lib/site";
import { PrintMemoButton } from "@/components/PrintMemoButton";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return TOOL_GUIDES.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const guide = getToolGuide(params.slug);
  if (!guide) return { title: "Calculators — Finance Hero" };
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `/tools/${guide.slug}`,
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      type: "website",
    },
  };
}

export default function ToolDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const guide = getToolGuide(params.slug);
  if (!guide) notFound();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: guide.headline,
      description: guide.metaDescription,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      url: `${SITE_URL}/tools/${guide.slug}`,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl">
          <Link
            href="/tools"
            className="no-print inline-flex items-center gap-1.5 text-xs text-mutedInk hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Calculators
          </Link>
          <p className="mt-5 text-xs font-medium uppercase tracking-widest text-brass">
            {guide.eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {guide.headline}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slateInk">
            {guide.intro}
          </p>
        </div>
        <PrintMemoButton title={guide.headline} />
      </div>

      {guide.slug === "compound-interest-calculator" && <CompoundingCalculator />}
      {guide.slug === "retirement-calculator" && <RetirementPlanner />}
      {guide.slug === "rmd-calculator" && <RmdCalculator />}
      {guide.slug === "dividend-calculator" && <DividendCalculator />}
      {guide.slug === "position-size-calculator" && <PositionSizeCalculator />}
      {guide.slug === "social-security-calculator" && <SocialSecurityCalculator />}
      {guide.slug === "roth-vs-traditional-ira-calculator" && <RothVsTraditionalCalculator />}
      {guide.slug === "debt-vs-invest-calculator" && <DebtVsInvestCalculator />}
      {guide.slug === "fee-killer-calculator" && <FeeKillerCalculator />}
      {guide.slug === "paycheck-calculator" && <PaycheckCalculator />}
      {guide.slug === "tax-bracket-calculator" && <TaxBracketCalculator />}
      {guide.slug === "sequence-risk-calculator" && <SequenceRiskCalculator />}
      {guide.slug === "kelly-criterion-calculator" && <KellyCalculator />}
      {guide.slug === "debt-avalanche-calculator" && <DebtAvalancheCalculator />}
      {guide.slug === "rent-vs-buy-calculator" && <RentVsBuyCalculator />}
      {guide.slug === "w2-vs-1099-calculator" && <W2Vs1099Calculator />}
      {guide.slug === "rsu-tax-calculator" && <RsuTaxCalculator />}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-hairline bg-alabaster p-6 lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-wider text-mutedInk">
            {guide.formulaTitle}
          </p>
          <p className="mt-3 rounded-lg border border-hairline bg-paper p-3 font-mono text-xs text-navy">
            {guide.formulaText}
          </p>
          <Link
            href={`/learn/${guide.relatedLearnSlug}`}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-navy hover:underline"
          >
            {guide.relatedLearnLabel} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {guide.faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-hairline bg-paper p-5">
              <h2 className="font-serif text-base font-medium text-ink">
                {faq.q}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slateInk">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
