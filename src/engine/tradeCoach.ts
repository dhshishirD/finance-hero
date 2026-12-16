import { EngineState, PerformanceMetrics } from "./types";

export interface TradeAudit {
  grade: "A" | "B" | "C" | "D" | "—";
  stopLossUsagePct: number;
  headline: string;
  findings: string[];
}

export function auditTradingSession(
  state: EngineState,
  metrics: PerformanceMetrics
): TradeAudit {
  const entryOrders = state.orders.filter(
    (o) => o.status === "FILLED" && !o.isClosingBracket
  );
  const withStop = entryOrders.filter((o) => typeof o.stopLoss === "number");
  const stopLossUsagePct =
    entryOrders.length > 0
      ? Math.round((withStop.length / entryOrders.length) * 100)
      : 0;

  if (metrics.totalTrades < 3) {
    return {
      grade: "—",
      stopLossUsagePct,
      headline: "Complete at least 3 closed trades to unlock your Risk Audit.",
      findings: [
        `Stop-Loss attachment rate so far: ${stopLossUsagePct}% of filled entries.`,
        "Aim for 2:1+ reward-to-risk and keep max drawdown below 10%.",
      ],
    };
  }

  let score = 0;
  const findings: string[] = [];

  if (metrics.profitFactor >= 1.75) {
    score += 3;
    findings.push(
      `Strong edge: Profit Factor of ${metrics.profitFactor} shows winners meaningfully outweigh losers.`
    );
  } else if (metrics.profitFactor >= 1.1) {
    score += 2;
    findings.push(
      `Positive but narrow edge (Profit Factor ${metrics.profitFactor}). Letting runners reach 2R–3R will widen margin.`
    );
  } else {
    findings.push(
      `Negative expectancy (Profit Factor ${metrics.profitFactor}). Cut losers earlier or wait for higher-skew setups.`
    );
  }

  if (metrics.maxDrawdownPct <= 5) {
    score += 3;
    findings.push(
      `Institutional capital preservation: Max Drawdown held at -${metrics.maxDrawdownPct.toFixed(2)}%.`
    );
  } else if (metrics.maxDrawdownPct <= 12) {
    score += 2;
    findings.push(
      `Moderate drawdown (-${metrics.maxDrawdownPct.toFixed(2)}%). Consider 0.5%–1% sizing during choppy regimes.`
    );
  } else {
    findings.push(
      `Elevated drawdown (-${metrics.maxDrawdownPct.toFixed(2)}%). Oversized positions threaten compounding.`
    );
  }

  if (stopLossUsagePct >= 75) {
    score += 2;
    findings.push(
      `High execution discipline: ${stopLossUsagePct}% of entries carried a predefined Stop-Loss.`
    );
  } else {
    findings.push(
      `Only ${stopLossUsagePct}% of entries had a predefined Stop-Loss. Define invalidation before clicking Submit.`
    );
  }

  const grade: TradeAudit["grade"] =
    score >= 7 ? "A" : score >= 5 ? "B" : score >= 3 ? "C" : "D";

  const headline =
    grade === "A"
      ? "Institutional discipline: positive expectancy with tight drawdown control."
      : grade === "B"
      ? "Solid execution foundation with room to sharpen risk-reward skew."
      : grade === "C"
      ? "Mixed execution: tighten stop-loss discipline and avoid oversizing."
      : "Capital at risk: pause, halve position size, and enforce hard 1% stops.";

  return {
    grade,
    stopLossUsagePct,
    headline,
    findings,
  };
}
