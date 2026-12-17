import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FINANCE_STORIES, getFinanceStory } from "@/data/stories";
import { ReadingProgress } from "@/components/ReadingProgress";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return FINANCE_STORIES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const story = getFinanceStory(params.slug);
  if (!story) return { title: "Chronicles — Finance Hero" };
  return {
    title: `${story.title} — Finance Hero`,
    description: story.subtitle,
    alternates: {
      canonical: `/stories/${story.slug}`,
    },
    openGraph: {
      title: `${story.title} — Finance Hero`,
      description: story.subtitle,
      type: "article",
    },
  };
}

export default function StoryDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const story = getFinanceStory(params.slug);
  if (!story) notFound();

  const baseUrl = SITE_URL;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.subtitle,
    image: `${baseUrl}/stories/${story.slug}/opengraph-image`,
    author: { "@type": "Organization", name: "Finance Hero" },
  };

  return (
    <article className="mx-auto max-w-4xl space-y-10 px-6 py-12">
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div>
        <Link
          href="/stories"
          className="inline-flex items-center gap-1.5 text-xs text-mutedInk hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Chronicles
        </Link>

        <p className="mt-6 font-mono text-xs uppercase tracking-widest text-brass">
          {story.era} · {story.figure}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-5xl">
          {story.title}
        </h1>
        <p className="mt-3 text-base text-slateInk">{story.subtitle}</p>
      </div>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-medium text-ink">
          1. The Rise &amp; Work
        </h2>
        <p className="text-base leading-relaxed text-slateInk">
          {story.workAndRise}
        </p>
      </section>

      <section className="rounded-2xl border border-crimson/25 bg-crimson/5 p-6 space-y-2">
        <h2 className="font-serif text-xl font-medium text-crimson">
          2. The Struggle &amp; Failure
        </h2>
        <p className="text-sm leading-relaxed text-ink">
          {story.theFailureOrStruggle}
        </p>
      </section>

      <section className="rounded-2xl border border-forest/25 bg-forest/5 p-6 space-y-2">
        <h2 className="font-serif text-xl font-medium text-forest">
          3. The Turning Point &amp; Moving Forward
        </h2>
        <p className="text-sm leading-relaxed text-ink">
          {story.turningPointAndMovingOn}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-medium text-ink">
          Enduring Lessons
        </h2>
        <ul className="space-y-2 rounded-xl border border-hairline bg-alabaster p-6 text-sm text-ink">
          {story.keyLessons.map((lesson, i) => (
            <li key={i} className="leading-relaxed">
              <span className="font-mono text-xs font-semibold text-navy mr-2">
                0{i + 1}.
              </span>
              {lesson}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-navy/20 bg-paper p-6 space-y-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-brass">
            Apply This Era&apos;s Lesson Today
          </p>
          <p className="mt-1 text-sm text-slateInk">
            {story.modernApplication}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={story.simulatorHref}
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-xs font-medium text-white hover:bg-navy/90"
          >
            {story.simulatorLabel} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={story.toolHref}
            className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-alabaster px-4 py-2.5 text-xs font-medium text-ink hover:border-navy"
          >
            {story.toolLabel} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </article>
  );
}
