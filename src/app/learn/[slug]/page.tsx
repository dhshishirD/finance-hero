import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPENDIUM_ENTRIES, getCompendiumEntry } from "@/data/compendium";
import { ConceptDiagram } from "@/components/ConceptDiagram";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return COMPENDIUM_ENTRIES.map((e) => ({ slug: e.slug }));
}

export default function CompendiumArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const entry = getCompendiumEntry(params.slug);
  if (!entry) notFound();

  return (
    <article className="mx-auto max-w-4xl px-6 py-12 space-y-10">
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
      </div>

      <blockquote className="rounded-xl border border-hairline bg-alabaster p-6 font-serif text-lg italic leading-relaxed text-ink">
        “{entry.axiom}”
      </blockquote>

      <ConceptDiagram type={entry.diagramType} />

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
