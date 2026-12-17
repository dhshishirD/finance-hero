import { NextResponse } from "next/server";

const WATCHLIST_SYMBOLS = ["SPY", "QQQ", "AAPL", "NVDA", "TSLA", "BTC-USD"];

interface YahooQuickResponse {
  chart?: {
    result?: Array<{
      meta?: {
        symbol?: string;
        regularMarketPrice?: number;
        chartPreviousClose?: number;
        previousClose?: number;
        marketState?: string;
      };
    }>;
  };
}

export async function GET() {
  const items = await Promise.all(
    WATCHLIST_SYMBOLS.map(async (sym) => {
      try {
        const res = await fetch(
          `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
            sym
          )}?range=1d&interval=5m&includePrePost=true`,
          {
            headers: {
              "User-Agent": "Mozilla/5.0 (compatible; FinanceHero/1.0)",
              Accept: "application/json",
            },
            cache: "no-store",
          }
        );
        if (!res.ok) return null;
        const json = (await res.json()) as YahooQuickResponse;
        const meta = json.chart?.result?.[0]?.meta;
        if (!meta || typeof meta.regularMarketPrice !== "number") return null;
        const price = meta.regularMarketPrice;
        const prev = meta.chartPreviousClose ?? meta.previousClose ?? price;
        const changePct = prev > 0 ? ((price - prev) / prev) * 100 : 0;
        return {
          symbol: meta.symbol || sym,
          price: Number(price.toFixed(2)),
          changePct: Number(changePct.toFixed(2)),
          marketState: meta.marketState || "REGULAR",
        };
      } catch {
        return null;
      }
    })
  );

  return NextResponse.json({
    updatedAt: new Date().toISOString(),
    items: items.filter(Boolean),
  });
}
