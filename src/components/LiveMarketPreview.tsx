"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

interface WatchItem {
  symbol: string;
  price: number;
  changePct: number;
  marketState: string;
}

interface Spark {
  closes: number[];
  price: number;
  previousClose: number;
  marketState: string;
}

const POLL_MS = 15_000;

// Lightweight: no chart library. Loads only when scrolled into view and pauses in background tabs.
export function LiveMarketPreview() {
  const rootRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [items, setItems] = useState<WatchItem[]>([]);
  const [symbol, setSymbol] = useState("SPY");
  const [spark, setSpark] = useState<Spark | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        setVisible(entries.some((e) => e.isIntersecting));
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const load = useCallback(async (sym: string) => {
    try {
      const [wRes, mRes] = await Promise.all([
        fetch("/api/watchlist"),
        fetch(`/api/market?symbol=${encodeURIComponent(sym)}&interval=15m`),
      ]);
      if (wRes.ok) {
        const w = await wRes.json();
        if (Array.isArray(w?.items)) setItems(w.items);
      }
      if (mRes.ok) {
        const m = await mRes.json();
        if (Array.isArray(m?.bars) && m.bars.length > 1) {
          setSpark({
            closes: m.bars.slice(-72).map((b: { close: number }) => b.close),
            price: m.price,
            previousClose: m.previousClose,
            marketState: m.marketState,
          });
          setFailed(false);
          return;
        }
      }
      setFailed(true);
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    load(symbol);
    const t = setInterval(() => {
      if (document.visibilityState === "visible") load(symbol);
    }, POLL_MS);
    return () => clearInterval(t);
  }, [visible, symbol, load]);

  const path = useMemo(() => {
    if (!spark) return null;
    const { closes } = spark;
    const min = Math.min(...closes);
    const max = Math.max(...closes);
    const span = max - min || 1;
    const w = 600;
    const h = 160;
    const pts = closes.map((c, i) => {
      const x = (i / (closes.length - 1)) * w;
      const y = h - 8 - ((c - min) / span) * (h - 16);
      return [x, y] as const;
    });
    const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
    return { line, area: `${line} L${w} ${h} L0 ${h} Z` };
  }, [spark]);

  const change = spark ? spark.price - spark.previousClose : 0;
  const changePct = spark && spark.previousClose ? (change / spark.previousClose) * 100 : 0;
  const up = change >= 0;
  const open = spark?.marketState === "REGULAR";

  return (
    <section
      ref={rootRef}
      aria-label="Live market preview"
      className="border-y border-hairline bg-paper"
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Ticker strip (fixed height to avoid layout shift) */}
        <div className="flex min-h-[40px] items-center gap-2 overflow-x-auto pb-1">
          {items.length === 0
            ? Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="h-8 w-28 shrink-0 rounded-lg bg-alabaster" />
              ))
            : items.map((it) => {
                const u = it.changePct >= 0;
                const sel = it.symbol === symbol;
                return (
                  <button
                    key={it.symbol}
                    type="button"
                    onClick={() => setSymbol(it.symbol)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition ${
                      sel
                        ? "border-navy bg-navy/5"
                        : "border-hairline bg-paper hover:border-navy/50"
                    }`}
                  >
                    <span className="font-mono font-semibold text-ink">{it.symbol}</span>
                    <span className="font-mono tabular-nums text-ink">
                      ${it.price.toFixed(2)}
                    </span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        u ? "text-forest" : "text-crimson"
                      }`}
                    >
                      {u ? "+" : ""}
                      {it.changePct.toFixed(2)}%
                    </span>
                  </button>
                );
              })}
        </div>

        <div className="mt-4 grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
          {/* Sparkline card */}
          <div className="rounded-xl border border-hairline bg-alabaster p-4 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-lg font-medium text-ink">{symbol}</span>
                <span className="font-mono text-sm tabular-nums text-ink">
                  {spark ? `$${spark.price.toFixed(2)}` : "—"}
                </span>
                {spark && (
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      up ? "text-forest" : "text-crimson"
                    }`}
                  >
                    {up ? "+" : ""}
                    {changePct.toFixed(2)}%
                  </span>
                )}
              </div>
              <span className="rounded-full border border-hairline bg-paper px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slateInk">
                {spark ? (open ? "Market open" : "Last close · market closed") : "Loading"}
              </span>
            </div>

            <div className="mt-3 h-[140px] sm:h-[160px]">
              {path ? (
                <svg
                  viewBox="0 0 600 160"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  role="img"
                  aria-label={`${symbol} recent price trend`}
                >
                  <path d={path.area} fill={up ? "#1B6B4A" : "#B3261E"} opacity="0.08" />
                  <path
                    d={path.line}
                    fill="none"
                    stroke={up ? "#1B6B4A" : "#B3261E"}
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-mutedInk">
                  {failed ? "Live prices are unavailable right now." : "Loading live prices…"}
                </div>
              )}
            </div>
          </div>

          {/* Pitch + CTA */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-widest text-brass">
              Live Market Preview
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
              Real prices. Virtual money. A coach after every trade.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slateInk">
              Practice with live US tickers and past market crashes. No sign-up.
              Every trade gets plain-English feedback.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/simulator"
                className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-medium text-white transition hover:bg-navy/90"
              >
                Practice a trade free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/simulator"
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-paper px-4 py-2.5 text-sm font-medium text-navy transition hover:border-navy"
              >
                Start Mission 1
              </Link>
            </div>
            <p className="mt-3 text-[11px] text-mutedInk">
              Educational simulation. Prices may be delayed. Not investment advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
