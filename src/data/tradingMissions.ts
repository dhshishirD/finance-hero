import { EngineState, PerformanceMetrics } from "@/engine/types";

export interface TradingMission {
  id: string;
  number: number;
  title: string;
  goalSummary: string;
  recommendedMode: "live" | "replay";
  recommendedRegimeId?: string;
  recommendedSymbol?: string;
  creditsReward: number;
  checkCompleted: (ctx: {
    state: EngineState;
    metrics: PerformanceMetrics;
    alphaVsBenchmark: number;
    mode: "live" | "replay";
    regimeId: string;
  }) => boolean;
}

export const TRADING_MISSIONS: TradingMission[] = [
  {
    id: "mission-first-shield",
    number: 1,
    title: "The First Shield",
    goalSummary:
      "Close at least 1 trade with a Stop-Loss attached on any Live ticker or Replay regime.",
    recommendedMode: "live",
    recommendedSymbol: "SPY",
    creditsReward: 15,
    checkCompleted: ({ state }) =>
      state.trades.length >= 1 &&
      state.orders.some((o) => o.type === "STOP" && o.isClosingBracket),
  },
  {
    id: "mission-1pct-steward",
    number: 2,
    title: "1% Risk Steward",
    goalSummary:
      "Complete 3+ closed trades while keeping Max Drawdown under 5.0%.",
    recommendedMode: "live",
    recommendedSymbol: "AAPL",
    creditsReward: 25,
    checkCompleted: ({ state, metrics }) =>
      state.trades.length >= 3 && metrics.maxDrawdownPct <= 5.0,
  },
  {
    id: "mission-survive-2008",
    number: 3,
    title: "Survive the 2008 Crash",
    goalSummary:
      "In the 2008 Credit Crisis replay, complete 2+ trades and finish with Max Drawdown under 8%.",
    recommendedMode: "replay",
    recommendedRegimeId: "bear-capitulation-2008",
    creditsReward: 35,
    checkCompleted: ({ state, metrics, mode, regimeId }) =>
      mode === "replay" &&
      regimeId === "bear-capitulation-2008" &&
      state.trades.length >= 2 &&
      metrics.maxDrawdownPct < 8.0,
  },
  {
    id: "mission-ride-breakout",
    number: 4,
    title: "Ride the Secular Breakout",
    goalSummary:
      "In the 2023–2024 Secular Breakout replay, achieve Profit Factor ≥ 1.5 across 2+ trades.",
    recommendedMode: "replay",
    recommendedRegimeId: "momentum-breakout-2023",
    creditsReward: 35,
    checkCompleted: ({ state, metrics, mode, regimeId }) =>
      mode === "replay" &&
      regimeId === "momentum-breakout-2023" &&
      state.trades.length >= 2 &&
      metrics.profitFactor >= 1.5,
  },
  {
    id: "mission-beat-benchmark",
    number: 5,
    title: "Positive Alpha",
    goalSummary:
      "Complete 4+ trades with a positive Total Return and beat Buy-and-Hold (Alpha > 0%).",
    recommendedMode: "live",
    recommendedSymbol: "QQQ",
    creditsReward: 50,
    checkCompleted: ({ state, metrics, alphaVsBenchmark }) =>
      state.trades.length >= 4 &&
      metrics.totalReturnPct > 0 &&
      alphaVsBenchmark > 0,
  },
];
