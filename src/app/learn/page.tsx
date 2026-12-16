import Link from "next/link";
import { COMPENDIUM_ENTRIES } from "@/data/compendium";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Classical Compendium — Finance Hero",
  description:
    "Timeless financial laws and trading risk principles distilled into visual models and interactive practice.",
};

export default function LearnIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Classical Compendium
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Timeless financial laws, stripped of noise.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slateInk">
          Every monograph distills a foundational principle from classic
          finance literature into one visual law, three rules, and a live
          market scenario to practice it.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {COMPENDIUM_ENTRIES.map((entry) => (
          <Link
            key={entry.slug}
            href={`/learn/${entry.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-hairline bg-paper p-7 transition hover:border-navy"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-mutedInk">
                <span>{entry.sourceTradition}</span>
                <span>{entry.readTime}</span>
              </div>
              <h2 className="mt-3 font-serif text-2xl font-medium text-ink group-hover:text-navy">
                {entry.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slateInk">
                {entry.subtitle}
              </p>
              <blockquote className="mt-4 border-l-2 border-brass pl-3 text-xs italic text-slateInk">
                “{entry.axiom}”
              </blockquote>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-navy">
              Read &amp; View Visual Model
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
