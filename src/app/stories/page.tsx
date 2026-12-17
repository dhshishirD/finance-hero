import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FINANCE_STORIES } from "@/data/stories";

export const metadata = {
  title: "Financial Chronicles: Ancient to Modern — Finance Hero",
  description:
    "True stories of struggle, failure, and recovery from Babylon to Wall Street—what the masters got wrong, how they rebuilt, and how to apply their lessons today.",
};

export default function StoriesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-12">
      <div className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-widest text-brass">
          Financial Chronicles · Ancient to Modern
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Their failures, turning points, and how they rebuilt.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slateInk">
          Markets change; human nature does not. Study how great investors and
          builders survived wipeouts, firings, and panics—and apply their exact
          lessons in our calculators and Trading Lab.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FINANCE_STORIES.map((story) => (
          <Link
            key={story.slug}
            href={`/stories/${story.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-hairline bg-paper p-7 transition hover:border-navy"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-brass">
                {story.era}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-ink group-hover:text-navy">
                {story.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slateInk">
                {story.subtitle}
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-navy">
              Read Rise, Failure &amp; Comeback
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
