import { EngineState, Order, PerformanceMetrics, TradeRecord } from "./types";

export interface TradeAudit {
  grade: "A" | "B" | "C" | "D" | "—";
  stopLossUsagePct: number;
  headline: string;
  findings: string[];
}

export interface TradeDiagnosis {
  verdict: "GOOD" | "MIXED" | "MISTAKE";
  label: string;
  detail: string;
}

export interface MasteryStatus {
  credits: number;
  level: 1 | 2 | 3 | 4;
  rankTitle: string;
  nextGoal: string;
  milestones: {
    id: string;
    title: string;
    done: boolean;
    credits: number;
  }[];
  certificateUnlocked: boolean;
}

export function diagnoseTrade(
  trade: TradeRecord,
  orders: Order[],
  startingCash: number
): TradeDiagnosis {
  const positionNotional = trade.entryPrice * trade.qty;
  const concentrationPct =
    startingCash > 0 ? (positionNotional / startingCash) * 100 : 0;

  // Find matching entry order around trade open date
  const matchingEntry = orders.find(
    (o) =>
      o.status === "FILLED" &&
      !o.isClosingBracket &&
      o.filledAt === trade.openedAt &&
      o.side === trade.side
  );
  const hadStopLoss = typeof matchingEntry?.stopLoss === "number";

  if (trade.realizedPnl > 0) {
    if (hadStopLoss && concentrationPct <= 35) {
      return {
        verdict: "GOOD",
        label: "Disciplined Win",
        detail: `Protected entry with a Stop-Loss and sized cleanly (${concentrationPct.toFixed(
          0
        )}% of capital) for +${trade.returnPct}% gain.`,
      };
    }
    if (!hadStopLoss) {
      return {
        verdict: "MIXED",
        label: "Lucky Win (No Stop)",
        detail: `Closed +$${trade.realizedPnl.toFixed(
          0
        )}, but entered without a Stop-Loss. Good outcome, risky habit.`,
      };
    }
    return {
      verdict: "MIXED",
      label: "Oversized Win",
      detail: `Won +$${trade.realizedPnl.toFixed(
        0
      )}, but committed ${concentrationPct.toFixed(
        0
      )}% of capital to one trade. Trim concentration.`,
    };
  }

  // Losing trade
  if (hadStopLoss && Math.abs(trade.returnPct) <= 4) {
    return {
      verdict: "GOOD",
      label: "Controlled Loss",
      detail: `Followed risk rules: exited cleanly at ${trade.returnPct}% with a predefined Stop-Loss.`,
    };
  }

  if (!hadStopLoss) {
    return {
      verdict: "MISTAKE",
      label: "Uncapped Loss (No Stop)",
      detail: `Lost $${Math.abs(trade.realizedPnl).toFixed(
        0
      )} (${trade.returnPct}%) without a Stop-Loss. Always set invalidation before entry.`,
    };
  }

  return {
    verdict: "MISTAKE",
    label: "Oversized Drawdown",
    detail: `Committed ${concentrationPct.toFixed(
      0
    )}% of capital and took a ${trade.returnPct}% hit. Use the 1% Risk button.`,
  };
}

export function computeMasteryProgress(
  state: EngineState,
  metrics: PerformanceMetrics,
  alphaVsBenchmark: number
): MasteryStatus {
  const entryOrders = state.orders.filter(
    (o) => o.status === "FILLED" && !o.isClosingBracket
  );
  const withStop = entryOrders.filter((o) => typeof o.stopLoss === "number");
  const stopPct =
    entryOrders.length > 0 ? (withStop.length / entryOrders.length) * 100 : 0;

  const m1 = entryOrders.length >= 1 && withStop.length >= 1;
  const m2 = metrics.totalTrades >= 3 && metrics.maxDrawdownPct <= 8;
  const m3 =
    metrics.totalTrades >= 5 && metrics.profitFactor >= 1.4 && stopPct >= 70;
  const m4 =
    metrics.totalTrades >= 5 &&
    alphaVsBenchmark > 0 &&
    metrics.maxDrawdownPct <= 10;

  const milestones = [
    {
      id: "m1",
      title: "1. First Risk-Protected Trade (Entry + Stop-Loss)",
      done: m1,
      credits: 100,
    },
    {
      id: "m2",
      title: "2. Capital Protector (3+ Trades, Max Drawdown ≤ 8%)",
      done: m2,
      credits: 250,
    },
    {
      id: "m3",
      title: "3. Edge Builder (5+ Trades, Profit Factor ≥ 1.4, 70%+ Stops)",
      done: m3,
      credits: 400,
    },
    {
      id: "m4",
      title: "4. Market Hero (Beat Buy & Hold with ≤ 10% Drawdown)",
      done: m4,
      credits: 750,
    },
  ];

  const credits =
    milestones.reduce((s, m) => s + (m.done ? m.credits : 0), 0) +
    metrics.totalTrades * 25;

  const completedCount = milestones.filter((m) => m.done).length;
  const level = (Math.min(4, Math.max(1, completedCount + (m1 ? 0 : 0))) || 1) as
    | 1
    | 2
    | 3
    | 4;

  const rankTitle = m4
    ? "Rank IV · Market Hero"
    : m3
    ? "Rank III · Edge Builder"
    : m2
    ? "Rank II · Risk Manager"
    : m1
    ? "Rank I · Disciplined Initiate"
    : "Level 0 · First Day Apprentice";

  const nextPending = milestones.find((m) => !m.done);
  const nextGoal = nextPending
    ? `Next: ${nextPending.title}`
    : "All Mastery Milestones Achieved — Certificate Unlocked!";

  return {
    credits,
    level,
    rankTitle,
    nextGoal,
    milestones,
    certificateUnlocked: m4,
  };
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

export interface BehavioralBiasAlert {
  bias: string;
  severity: "warning" | "ok";
  explanation: string;
}

/**
 * Detects classic behavioral finance biases (Kahneman-Tversky / Odean)
 * from the trader's closed trade sequence and order sizing.
 */
export function detectBehavioralBiases(
  state: EngineState,
  metrics: PerformanceMetrics
): BehavioralBiasAlert[] {
  const alerts: BehavioralBiasAlert[] = [];
  const trades = state.trades; // newest-first

  if (trades.length < 2) {
    return [
      {
        bias: "Behavioral Telemetry Calibrating",
        severity: "ok",
        explanation:
          "Close 2+ trades to run Disposition Effect and Revenge-Trading diagnostics.",
      },
    ];
  }

  // 1. Disposition Effect (Odean 1998): cutting winners smaller than average losses
  if (metrics.avgLoss > 0 && metrics.avgWin > 0 && metrics.avgLoss > metrics.avgWin * 1.25) {
    alerts.push({
      bias: "Disposition Effect Detected",
      severity: "warning",
      explanation: `Your average loss ($${metrics.avgLoss.toFixed(
        0
      )}) is larger than your average win ($${metrics.avgWin.toFixed(
        0
      )}). You are cutting winners too early and letting losers run.`,
    });
  } else if (metrics.avgWin > 0) {
    alerts.push({
      bias: "Payoff Skew Healthy",
      severity: "ok",
      explanation:
        "No Disposition Effect: your average winners are keeping pace with or exceeding your average losers.",
    });
  }

  // 2. Revenge Trading / Tilt Sizing: increasing notional size >35% right after a loss
  let revengeCount = 0;
  for (let i = 0; i < trades.length - 1; i++) {
    const newer = trades[i];
    const prior = trades[i + 1];
    if (
      prior.realizedPnl < 0 &&
      newer.entryPrice * newer.qty > prior.entryPrice * prior.qty * 1.35
    ) {
      revengeCount++;
    }
  }

  if (revengeCount > 0) {
    alerts.push({
      bias: "Revenge / Tilt Sizing Alert",
      severity: "warning",
      explanation: `Detected ${revengeCount} instance(s) where position size jumped >35% immediately after a losing trade. Halve size after losses instead.`,
    });
  }

  return alerts;
}
