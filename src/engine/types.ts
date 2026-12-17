export type OrderSide = "BUY" | "SELL";
export type OrderType = "MARKET" | "LIMIT" | "STOP";
export type OrderStatus = "PENDING" | "FILLED" | "CANCELLED" | "REJECTED";

export interface Bar {
  time: string | number; // YYYY-MM-DD for daily, Unix seconds for intraday
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Order {
  id: string;
  symbol: string;
  side: OrderSide;
  type: OrderType;
  qty: number;
  limitPrice?: number;
  stopPrice?: number;
  stopLoss?: number;
  takeProfit?: number;
  status: OrderStatus;
  createdAt: string;
  filledAt?: string;
  filledPrice?: number;
  reason?: string;
  ocoGroupId?: string;
  isClosingBracket?: boolean;
}

export interface Position {
  symbol: string;
  qty: number; // positive = long, negative = short
  avgEntryPrice: number;
  stopLoss?: number;
  takeProfit?: number;
}

export interface TradeRecord {
  id: string;
  symbol: string;
  side: OrderSide;
  qty: number;
  entryPrice: number;
  exitPrice: number;
  realizedPnl: number;
  returnPct: number;
  openedAt: string;
  closedAt: string;
}

export interface EquityPoint {
  time: string;
  equity: number;
  drawdownPct: number;
}

export interface EngineConfig {
  startingCash: number;
  slippageBps: number; // basis points, e.g., 2 = 0.02%
  commissionPerOrder: number;
}

export interface EngineState {
  config: EngineConfig;
  cash: number;
  position: Position | null;
  positionOpenedAt: string | null;
  orders: Order[];
  trades: TradeRecord[];
  equityHistory: EquityPoint[];
  peakEquity: number;
  maxDrawdownPct: number;
  lastError: string | null;
}

export interface PerformanceMetrics {
  totalTrades: number;
  winRatePct: number;
  profitFactor: number;
  expectancy: number;
  avgWin: number;
  avgLoss: number;
  totalReturnPct: number;
  maxDrawdownPct: number;
  netRealizedPnl: number;
}
