import { Bar } from "../engine/types";

export interface MarketRegime {
  id: string;
  symbol: string;
  name: string;
  era: string;
  summary: string;
  lessonFocus: string;
  warmupCount: number;
  bars: Bar[];
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateBusinessDates(startYear: number, startMonth: number, count: number): string[] {
  const dates: string[] = [];
  const d = new Date(Date.UTC(startYear, startMonth - 1, 2));
  while (dates.length < count) {
    const day = d.getUTCDay();
    if (day !== 0 && day !== 6) {
      dates.push(d.toISOString().slice(0, 10));
    }
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return dates;
}

interface PhaseSpec {
  bars: number;
  drift: number;
  vol: number;
}

function generateRegimeBars(
  seed: number,
  startYear: number,
  startMonth: number,
  startPrice: number,
  phases: PhaseSpec[]
): Bar[] {
  const rand = mulberry32(seed);
  const totalBars = phases.reduce((s, p) => s + p.bars, 0);
  const dates = generateBusinessDates(startYear, startMonth, totalBars);

  const bars: Bar[] = [];
  let price = startPrice;
  let idx = 0;

  for (const phase of phases) {
    for (let i = 0; i < phase.bars; i++) {
      // Box-Muller normal approximation
      const u1 = Math.max(1e-6, rand());
      const u2 = rand();
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);

      const gap = (rand() - 0.5) * phase.vol * 0.35;
      const open = Math.max(5, price * (1 + gap));
      const ret = phase.drift + z * phase.vol;
      const close = Math.max(5, open * (1 + ret));

      const bodyHigh = Math.max(open, close);
      const bodyLow = Math.min(open, close);
      const upperWick = Math.abs(rand() * phase.vol * 0.9) * bodyHigh;
      const lowerWick = Math.abs(rand() * phase.vol * 0.9) * bodyLow;

      const high = bodyHigh + upperWick;
      const low = Math.max(1, bodyLow - lowerWick);
      const volume = Math.round(
        (45_000_000 + rand() * 35_000_000) * (1 + Math.abs(ret) * 28)
      );

      bars.push({
        time: dates[idx++],
        open: Number(open.toFixed(2)),
        high: Number(high.toFixed(2)),
        low: Number(low.toFixed(2)),
        close: Number(close.toFixed(2)),
        volume,
      });

      price = close;
    }
  }

  return bars;
}

export const MARKET_REGIMES: MarketRegime[] = [
  {
    id: "liquidity-shock-2020",
    symbol: "QQQ",
    name: "2020 Shock & V-Recovery",
    era: "Feb 2020 – Dec 2020",
    summary:
      "Sharp liquidity liquidation followed by an institutional V-shaped trend reversal.",
    lessonFocus: "Surviving drawdown via hard stop-losses, then pyramiding into strength.",
    warmupCount: 90,
    bars: generateRegimeBars(202003, 2019, 10, 195, [
      { bars: 90, drift: 0.0018, vol: 0.009 },
      { bars: 28, drift: -0.011, vol: 0.028 },
      { bars: 18, drift: 0.002, vol: 0.024 },
      { bars: 95, drift: 0.0042, vol: 0.014 },
      { bars: 40, drift: 0.0012, vol: 0.012 },
    ]),
  },
  {
    id: "bear-capitulation-2008",
    symbol: "SPY",
    name: "2008 Credit Crisis",
    era: "2008 – 2009",
    summary:
      "Prolonged systemic downtrend punctuated by violent short-covering rallies.",
    lessonFocus: "Respecting downtrends, short-side risk sizing, and avoiding catching falling knives.",
    warmupCount: 90,
    bars: generateRegimeBars(200809, 2008, 3, 138, [
      { bars: 90, drift: -0.0008, vol: 0.012 },
      { bars: 55, drift: -0.0065, vol: 0.029 },
      { bars: 35, drift: 0.0005, vol: 0.022 },
      { bars: 90, drift: 0.0038, vol: 0.016 },
    ]),
  },
  {
    id: "momentum-breakout-2023",
    symbol: "NVDA",
    name: "2023–2024 Secular Breakout",
    era: "2023 – 2024",
    summary:
      "Multi-month base breakout with high-momentum trend legs and shallow pullbacks.",
    lessonFocus: "Letting winners run with trailing stops instead of taking premature profits.",
    warmupCount: 90,
    bars: generateRegimeBars(202305, 2022, 11, 145, [
      { bars: 90, drift: 0.0015, vol: 0.018 },
      { bars: 50, drift: 0.0065, vol: 0.023 },
      { bars: 45, drift: 0.0004, vol: 0.016 },
      { bars: 85, drift: 0.0052, vol: 0.021 },
    ]),
  },
  {
    id: "range-mean-reversion",
    symbol: "GLD",
    name: "Range-Bound Consolidation",
    era: "Sideways Macro Regime",
    summary:
      "Choppy, range-bound market that punishes breakout chasers and rewards disciplined levels.",
    lessonFocus: "Limit orders at support/resistance and patience when no edge exists.",
    warmupCount: 90,
    bars: generateRegimeBars(201501, 2015, 1, 175, [
      { bars: 90, drift: 0.0002, vol: 0.009 },
      { bars: 45, drift: 0.0015, vol: 0.009 },
      { bars: 45, drift: -0.0015, vol: 0.009 },
      { bars: 45, drift: 0.0014, vol: 0.008 },
      { bars: 45, drift: -0.0014, vol: 0.008 },
    ]),
  },
  {
    id: "tech-bubble-2000",
    symbol: "NDX",
    name: "1999–2000 Blow-Off & Bust",
    era: "1999 – 2001",
    summary:
      "Parabolic late-cycle euphoria followed by an unforgiving multi-wave unwinding.",
    lessonFocus: "Trailing stops during parabolic momentum and refusing to average down in structural tops.",
    warmupCount: 90,
    bars: generateRegimeBars(200003, 1999, 6, 210, [
      { bars: 90, drift: 0.0028, vol: 0.017 },
      { bars: 45, drift: 0.0075, vol: 0.024 },
      { bars: 50, drift: -0.0068, vol: 0.028 },
      { bars: 75, drift: -0.0038, vol: 0.022 },
    ]),
  },
  {
    id: "rate-tightening-2022",
    symbol: "IWM",
    name: "2022 Rate-Hike Bear Market",
    era: "Jan 2022 – Dec 2022",
    summary:
      "Persistent lower highs and bear-market rallies driven by aggressive monetary tightening.",
    lessonFocus: "Capital preservation, shorting failed rallies, and avoiding premature bottom-calling.",
    warmupCount: 90,
    bars: generateRegimeBars(202201, 2021, 9, 224, [
      { bars: 90, drift: 0.0004, vol: 0.013 },
      { bars: 55, drift: -0.0042, vol: 0.021 },
      { bars: 30, drift: 0.0035, vol: 0.019 },
      { bars: 55, drift: -0.0036, vol: 0.020 },
      { bars: 40, drift: 0.0008, vol: 0.015 },
    ]),
  },
  {
    id: "high-beta-boom-bust-2021",
    symbol: "ARKK",
    name: "2021 High-Beta Boom & Unwind",
    era: "2020 – 2022",
    summary:
      "Speculative growth mania followed by a 70% multi-quarter drawdown.",
    lessonFocus: "Taking partial profits into euphoria and never marrying high-beta stories.",
    warmupCount: 90,
    bars: generateRegimeBars(202102, 2020, 7, 78, [
      { bars: 90, drift: 0.0045, vol: 0.021 },
      { bars: 40, drift: 0.0062, vol: 0.026 },
      { bars: 65, drift: -0.0062, vol: 0.030 },
      { bars: 75, drift: -0.0048, vol: 0.027 },
    ]),
  },
  {
    id: "crypto-cycle-2021",
    symbol: "IBIT",
    name: "Digital Asset Volatility Cycle",
    era: "High-Volatility Regime",
    summary:
      "Explosive momentum legs interrupted by 30%–45% mid-cycle shakeouts.",
    lessonFocus: "Volatility-adjusted position sizing (0.5% risk) when daily ATR doubles.",
    warmupCount: 90,
    bars: generateRegimeBars(202401, 2023, 6, 32, [
      { bars: 90, drift: 0.0032, vol: 0.026 },
      { bars: 45, drift: 0.0078, vol: 0.034 },
      { bars: 40, drift: -0.0055, vol: 0.032 },
      { bars: 85, drift: 0.0046, vol: 0.028 },
    ]),
  },
];

export function getRegimeById(id?: string | null): MarketRegime {
  return MARKET_REGIMES.find((r) => r.id === id) ?? MARKET_REGIMES[0];
}
