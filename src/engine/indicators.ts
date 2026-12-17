import { Bar } from "./types";

export interface LinePoint {
  time: string | number;
  value: number;
}

export function computeSMA(bars: Bar[], period: number): LinePoint[] {
  if (bars.length < period) return [];
  const result: LinePoint[] = [];
  let sum = 0;

  for (let i = 0; i < bars.length; i++) {
    sum += bars[i].close;
    if (i >= period) {
      sum -= bars[i - period].close;
    }
    if (i >= period - 1) {
      result.push({
        time: bars[i].time,
        value: Number((sum / period).toFixed(2)),
      });
    }
  }
  return result;
}

export function computeEMA(bars: Bar[], period: number): LinePoint[] {
  if (bars.length < period) return [];
  const k = 2 / (period + 1);
  const result: LinePoint[] = [];

  let seedSum = 0;
  for (let i = 0; i < period; i++) {
    seedSum += bars[i].close;
  }
  let ema = seedSum / period;
  result.push({ time: bars[period - 1].time, value: Number(ema.toFixed(2)) });

  for (let i = period; i < bars.length; i++) {
    ema = bars[i].close * k + ema * (1 - k);
    result.push({ time: bars[i].time, value: Number(ema.toFixed(2)) });
  }
  return result;
}

export interface BollingerResult {
  upper: LinePoint[];
  lower: LinePoint[];
}

export function computeBollingerBands(
  bars: Bar[],
  period = 20,
  stdDevMult = 2
): BollingerResult {
  const upper: LinePoint[] = [];
  const lower: LinePoint[] = [];
  if (bars.length < period) return { upper, lower };

  for (let i = period - 1; i < bars.length; i++) {
    let sum = 0;
    for (let j = i - period + 1; j <= i; j++) {
      sum += bars[j].close;
    }
    const mean = sum / period;

    let sqDiff = 0;
    for (let j = i - period + 1; j <= i; j++) {
      const diff = bars[j].close - mean;
      sqDiff += diff * diff;
    }
    const std = Math.sqrt(sqDiff / period);
    const time = bars[i].time;

    upper.push({ time, value: Number((mean + stdDevMult * std).toFixed(2)) });
    lower.push({ time, value: Number((mean - stdDevMult * std).toFixed(2)) });
  }
  return { upper, lower };
}

export function computeLatestRSI(bars: Bar[], period = 14): number | null {
  if (bars.length <= period) return null;
  let gainSum = 0;
  let lossSum = 0;

  for (let i = 1; i <= period; i++) {
    const change = bars[i].close - bars[i - 1].close;
    if (change >= 0) gainSum += change;
    else lossSum += Math.abs(change);
  }

  let avgGain = gainSum / period;
  let avgLoss = lossSum / period;

  for (let i = period + 1; i < bars.length; i++) {
    const change = bars[i].close - bars[i - 1].close;
    const gain = change > 0 ? change : 0;
    const loss = change < 0 ? Math.abs(change) : 0;
    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;
  }

  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return Number((100 - 100 / (1 + rs)).toFixed(1));
}
