import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ACADEMIC_CITATIONS,
  COMPENDIUM_ENTRIES,
  ENTRY_LEVEL_MAP,
  getCompendiumEntry,
} from "@/data/compendium";
import { ConceptDiagram } from "@/components/ConceptDiagram";
import { ArticleCover } from "@/components/ArticleCover";
import { ReadingProgress } from "@/components/ReadingProgress";
import { DocumentXRay } from "@/components/DocumentXRay";
import { resolveDocumentXRayKey } from "@/lib/documentXRayKey";
import usConstants from "@/data/us-constants.json";
import { SITE_URL } from "@/lib/site";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return COMPENDIUM_ENTRIES.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const entry = getCompendiumEntry(params.slug);
  if (!entry) return { title: "Compendium — Finance Hero" };
  return {
    title: `${entry.title} — Finance Hero`,
    description: `${entry.subtitle} ${entry.axiom}`,
    alternates: {
      canonical: `/learn/${entry.slug}`,
    },
    openGraph: {
      title: `${entry.title} — Finance Hero`,
      description: entry.subtitle,
      type: "article",
    },
  };
}

export default function CompendiumArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const entry = getCompendiumEntry(params.slug);
  if (!entry) notFound();

  const xrayKey = resolveDocumentXRayKey(entry.slug, entry.diagramType);
  const baseUrl = SITE_URL;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: entry.title,
      description: entry.subtitle,
      image: `${baseUrl}/learn/${entry.slug}/opengraph-image`,
      author: {
        "@type": "Organization",
        name: "Finance Hero",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: entry.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        { "@type": "ListItem", position: 2, name: "Academy", item: "/learn" },
        { "@type": "ListItem", position: 3, name: entry.title },
      ],
    },
  ];

  return (
    <article className="mx-auto max-w-4xl px-6 py-12 space-y-12">
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div>
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 text-xs text-mutedInk hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Compendium
        </Link>

        <p className="mt-6 text-xs font-medium uppercase tracking-widest text-brass">
          {entry.sourceTradition} · {entry.readTime}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-5xl">
          {entry.title}
        </h1>
        <p className="mt-3 text-base text-slateInk">{entry.subtitle}</p>

        {/* E-E-A-T Freshness & Official Sources Trust Bar */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-mutedInk">
          <span>Last Updated: {usConstants.lastUpdated}</span>
          <span>·</span>
          <span>
            Primary US References:{" "}
            {usConstants.primarySources.slice(0, 3).map((src, idx) => (
              <span key={src.name}>
                {idx > 0 && ", "}
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy underline decoration-hairline hover:decoration-navy"
                >
                  {src.name}
                </a>
              </span>
            ))}
          </span>
          <Link
            href={`/simulator?regime=${entry.regimeId}`}
            className="inline-flex items-center gap-1 rounded-full border border-navy/25 bg-alabaster px-2.5 py-0.5 text-[11px] font-medium text-navy hover:bg-navy hover:text-white transition"
          >
            Practice in Trading Lab <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* 60-Word Direct Answer Box (AI & Search Extraction) */}
      <div className="rounded-xl border border-forest/25 border-l-4 border-l-forest bg-alabaster p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-forest">
          Direct Answer
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink">
          {entry.subtitle} {entry.axiom} {entry.workedExample.takeaway}
        </p>
      </div>

      <ArticleCover
        type={entry.diagramType}
        level={ENTRY_LEVEL_MAP[entry.slug] ?? 3}
      />

      <blockquote className="rounded-xl border border-hairline bg-alabaster p-6 font-serif text-lg italic leading-relaxed text-ink">
        “{entry.axiom}”
      </blockquote>

      <ConceptDiagram type={entry.diagramType} />

      {xrayKey && <DocumentXRay blueprintKey={xrayKey} />}

      {/* Core Mechanism & Historical Context */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-medium text-ink">
          Why This Principle Works
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-slateInk">
          {entry.deepAnalysis.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      {/* Worked Mathematical Walkthrough */}
      <section className="rounded-2xl border border-hairline bg-alabaster p-6 sm:p-8 space-y-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-brass">
            Real Numbers Walkthrough
          </p>
          <h2 className="mt-1 font-serif text-xl font-medium text-ink">
            {entry.workedExample.title}
          </h2>
          <p className="mt-2 text-sm text-slateInk">
            {entry.workedExample.scenario}
          </p>
        </div>

        <ol className="space-y-2.5 border-l-2 border-navy/25 pl-4 text-sm text-ink">
          {entry.workedExample.steps.map((step, i) => (
            <li key={i} className="leading-relaxed">
              <span className="font-mono text-xs font-semibold text-navy mr-2">
                0{i + 1}.
              </span>
              {step}
            </li>
          ))}
        </ol>

        <p className="border-t border-hairline pt-3 text-xs font-medium text-forest">
          Key Takeaway: {entry.workedExample.takeaway}
        </p>
      </section>

      {/* Three Operational Rules */}
      <section className="space-y-5">
        <h2 className="font-serif text-2xl font-medium text-ink">
          Three Operational Rules
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {entry.rules.map((r) => (
            <div
              key={r.heading}
              className="rounded-xl border border-hairline bg-paper p-5"
            >
              <h3 className="font-serif text-base font-medium text-navy">
                {r.heading}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slateInk">
                {r.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reference Table */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl font-medium text-ink">
          {entry.tableTitle}
        </h2>
        <div className="overflow-x-auto rounded-xl border border-hairline">
          <table className="w-full text-left text-sm">
            <thead className="bg-alabaster text-xs uppercase tracking-wider text-mutedInk">
              <tr>
                {entry.tableHeaders.map((h) => (
                  <th key={h} className="px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline font-mono tabular-nums">
              {entry.tableRows.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 text-slateInk">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Common Mistakes vs. Institutional Standard */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-medium text-ink">
          Common Pitfalls &amp; Fixes
        </h2>
        <div className="divide-y divide-hairline rounded-xl border border-hairline bg-paper">
          {entry.pitfalls.map((p, i) => (
            <div
              key={i}
              className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 sm:gap-6"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-crimson">
                  Mistake
                </p>
                <p className="mt-1 text-sm text-ink">{p.mistake}</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-forest">
                  Institutional Fix
                </p>
                <p className="mt-1 text-sm text-slateInk">{p.fix}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Questions */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-medium text-ink">
          Key Questions Answered
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {entry.faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-hairline bg-alabaster p-5"
            >
              <h3 className="font-serif text-base font-medium text-ink">
                {faq.q}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slateInk">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Empirical & Peer-Reviewed Citations */}
      {ACADEMIC_CITATIONS[entry.slug] && (
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-medium text-ink">
            Empirical &amp; Academic Foundation
          </h2>
          <div className="space-y-3 rounded-xl border border-hairline bg-paper p-5">
            {ACADEMIC_CITATIONS[entry.slug].map((cite, idx) => (
              <div
                key={idx}
                className="border-b border-hairline pb-3 last:border-b-0 last:pb-0"
              >
                <p className="text-xs font-medium text-navy">
                  {cite.authors} ({cite.year}).{" "}
                  <span className="italic">“{cite.title}”</span> ·{" "}
                  <span className="text-mutedInk">{cite.journal}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slateInk">
                  {cite.finding}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Trading Lab Bridge */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-navy/20 bg-alabaster p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-brass">
            Apply Immediately
          </p>
          <p className="mt-1 font-serif text-xl font-medium text-ink">
            Don’t just memorize the rule — execute it under pressure.
          </p>
        </div>
        <Link
          href={`/simulator?regime=${entry.regimeId}`}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-medium text-white transition hover:bg-navy/90"
        >
          {entry.regimeLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
