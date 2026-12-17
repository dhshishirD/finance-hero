import { NextRequest, NextResponse } from "next/server";
import { Bar } from "@/engine/types";

interface YahooQuote {
  open?: (number | null)[];
  high?: (number | null)[];
  low?: (number | null)[];
  close?: (number | null)[];
  volume?: (number | null)[];
}

interface YahooChartResponse {
  chart?: {
    result?: Array<{
      meta?: {
        symbol?: string;
        shortName?: string;
        longName?: string;
        currency?: string;
        exchangeName?: string;
        regularMarketPrice?: number;
        chartPreviousClose?: number;
        previousClose?: number;
        marketState?: string;
      };
      timestamp?: number[];
      indicators?: {
        quote?: YahooQuote[];
      };
    }>;
    error?: { description?: string } | null;
  };
}

const INTERVAL_MAP: Record<string, { interval: string; range: string; isIntraday: boolean }> = {
  "5m": { interval: "5m", range: "5d", isIntraday: true },
  "15m": { interval: "15m", range: "5d", isIntraday: true },
  "1h": { interval: "60m", range: "1mo", isIntraday: true },
  "1d": { interval: "1d", range: "1y", isIntraday: false },
};

export async function GET(request: NextRequest) {
  const rawSymbol = request.nextUrl.searchParams.get("symbol") || "SPY";
  const rawInterval = (request.nextUrl.searchParams.get("interval") || "15m").toLowerCase();
  const symbol = rawSymbol.trim().toUpperCase();
  const spec = INTERVAL_MAP[rawInterval] ?? INTERVAL_MAP["15m"];

  if (!/^[A-Z0-9.\-^=]{1,12}$/.test(symbol)) {
    return NextResponse.json(
      { error: "Invalid ticker symbol format." },
      { status: 400 }
    );
  }

  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    symbol
  )}?range=${spec.range}&interval=${spec.interval}&includePrePost=true`;

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; FinanceHero/1.0)",
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Market data provider returned HTTP ${res.status}.` },
        { status: 502 }
      );
    }

    const json = (await res.json()) as YahooChartResponse;
    const result = json.chart?.result?.[0];

    if (!result || !result.timestamp || !result.indicators?.quote?.[0]) {
      return NextResponse.json(
        {
          error:
            json.chart?.error?.description ||
            `No market data found for "${symbol}".`,
        },
        { status: 404 }
      );
    }

    const timestamps = result.timestamp;
    const quote = result.indicators.quote[0];
    const bars: Bar[] = [];
    const seenKeys = new Set<string | number>();

    for (let i = 0; i < timestamps.length; i++) {
      const o = quote.open?.[i];
      const h = quote.high?.[i];
      const l = quote.low?.[i];
      const c = quote.close?.[i];
      const v = quote.volume?.[i] ?? 0;

      if (
        typeof o !== "number" ||
        typeof h !== "number" ||
        typeof l !== "number" ||
        typeof c !== "number" ||
        !Number.isFinite(o) ||
        !Number.isFinite(h) ||
        !Number.isFinite(l) ||
        !Number.isFinite(c)
      ) {
        continue;
      }

      const timeKey: string | number = spec.isIntraday
        ? timestamps[i]
        : new Date(timestamps[i] * 1000).toISOString().slice(0, 10);

      if (seenKeys.has(timeKey)) {
        const existing = bars[bars.length - 1];
        if (existing && existing.time === timeKey) {
          existing.high = Number(Math.max(existing.high, h).toFixed(2));
          existing.low = Number(Math.min(existing.low, l).toFixed(2));
          existing.close = Number(c.toFixed(2));
          existing.volume = Math.max(existing.volume, Math.round(v));
        }
        continue;
      }
      seenKeys.add(timeKey);

      bars.push({
        time: timeKey,
        open: Number(o.toFixed(2)),
        high: Number(h.toFixed(2)),
        low: Number(l.toFixed(2)),
        close: Number(c.toFixed(2)),
        volume: Math.round(v),
      });
    }

    if (bars.length < 10) {
      return NextResponse.json(
        { error: `Insufficient historical bars for "${symbol}".` },
        { status: 404 }
      );
    }

    const meta = result.meta ?? {};
    const lastBar = bars[bars.length - 1];
    const prevClose = meta.chartPreviousClose ?? meta.previousClose ?? bars[0].open;
    const livePrice = meta.regularMarketPrice ?? lastBar.close;

    return NextResponse.json({
      symbol: meta.symbol || symbol,
      name: meta.shortName || meta.longName || symbol,
      currency: meta.currency || "USD",
      exchange: meta.exchangeName || "US Market",
      marketState: meta.marketState || "REGULAR",
      interval: rawInterval,
      price: Number(livePrice.toFixed(2)),
      previousClose: Number(prevClose.toFixed(2)),
      fetchedAt: new Date().toISOString(),
      bars,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach market data provider right now." },
      { status: 502 }
    );
  }
}
