"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  ACADEMY_STAGES,
  COMPENDIUM_ENTRIES,
  ENTRY_LEVEL_MAP,
} from "@/data/compendium";
import { ArticleCover } from "./ArticleCover";

export function AcademyHub() {
  const [selectedLevel, setSelectedLevel] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = COMPENDIUM_ENTRIES.filter((entry) => {
    const levelMatch =
      selectedLevel === 0 || (ENTRY_LEVEL_MAP[entry.slug] ?? 3) === selectedLevel;
    if (!levelMatch) return false;
    if (!q) return true;
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.subtitle.toLowerCase().includes(q) ||
      entry.sourceTradition.toLowerCase().includes(q)
    );
  });

  const activeStage = ACADEMY_STAGES.find((s) => s.level === selectedLevel);

  return (
    <div className="space-y-8">
      {/* 4-Stage Academy Filter Tabs + Search */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedLevel(0)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition ${
              selectedLevel === 0
                ? "bg-navy text-white"
                : "border border-hairline bg-paper text-slateInk hover:border-navy hover:text-ink"
            }`}
          >
            All Guides ({COMPENDIUM_ENTRIES.length})
          </button>
          {ACADEMY_STAGES.map((stage) => {
            const count = COMPENDIUM_ENTRIES.filter(
              (e) => (ENTRY_LEVEL_MAP[e.slug] ?? 3) === stage.level
            ).length;
            return (
              <button
                key={stage.level}
                type="button"
                onClick={() => setSelectedLevel(stage.level)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition ${
                  selectedLevel === stage.level
                    ? "bg-navy text-white"
                    : "border border-hairline bg-paper text-slateInk hover:border-navy hover:text-ink"
                }`}
              >
                {stage.name} ({count})
              </button>
            );
          })}
          </div>

          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-mutedInk" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${COMPENDIUM_ENTRIES.length} guides (e.g. W-2, Roth)`}
              className="w-full rounded-lg border border-hairline bg-paper py-2 pl-8 pr-3 text-xs text-ink placeholder:text-mutedInk focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        {activeStage && (
          <p className="rounded-xl border border-hairline bg-alabaster px-4 py-3 text-xs text-slateInk">
            <strong className="text-navy">{activeStage.name}:</strong>{" "}
            {activeStage.tagline}
          </p>
        )}
      </div>

      {/* Visual Card Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((entry) => {
          const level = ENTRY_LEVEL_MAP[entry.slug] ?? 3;
          return (
            <Link
              key={entry.slug}
              href={`/learn/${entry.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-hairline bg-paper p-5 transition hover:border-navy"
            >
              <div>
                <ArticleCover type={entry.diagramType} level={level} compact />

                <div className="mt-4 flex items-center justify-between text-[11px] text-mutedInk">
                  <span>{entry.sourceTradition}</span>
                  <span>{entry.readTime}</span>
                </div>
                <h2 className="mt-2 font-serif text-xl font-medium text-ink group-hover:text-navy">
                  {entry.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slateInk">
                  {entry.subtitle}
                </p>
                <blockquote className="mt-3 border-l-2 border-brass pl-3 text-xs italic text-slateInk">
                  “{entry.axiom}”
                </blockquote>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-navy">
                Open Visual Guide &amp; Worked Math
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
