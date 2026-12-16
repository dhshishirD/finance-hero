import { Bar } from "./types";

export interface LinePoint {
  time: string;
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
