import {
  Bar,
  EngineConfig,
  EngineState,
  Order,
  OrderSide,
  OrderType,
  PerformanceMetrics,
} from "./types";

const DEFAULT_CONFIG: EngineConfig = {
  startingCash: 100_000,
  slippageBps: 2,
  commissionPerOrder: 0,
};

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function makeId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function applySlippage(price: number, side: OrderSide, slippageBps: number): number {
  const mult = slippageBps / 10_000;
  const adjusted = side === "BUY" ? price * (1 + mult) : price * (1 - mult);
  return round2(adjusted);
}

export function createInitialState(
  config: Partial<EngineConfig> = {},
  initialBar?: Bar
): EngineState {
  const merged: EngineConfig = { ...DEFAULT_CONFIG, ...config };
  return {
    config: merged,
    cash: merged.startingCash,
    position: null,
    positionOpenedAt: null,
    orders: [],
    trades: [],
    equityHistory: initialBar
      ? [{ time: String(initialBar.time), equity: merged.startingCash, drawdownPct: 0 }]
      : [],
    peakEquity: merged.startingCash,
    maxDrawdownPct: 0,
    lastError: null,
  };
}

export function computeEquity(state: EngineState, markPrice: number): number {
  if (!state.position) return round2(state.cash);
  return round2(state.cash + state.position.qty * markPrice);
}

export function computeUnrealizedPnl(state: EngineState, markPrice: number): number {
  if (!state.position) return 0;
  return round2((markPrice - state.position.avgEntryPrice) * state.position.qty);
}

function executeFill(
  state: EngineState,
  order: Order,
  fillPrice: number,
  fillTime: string
): EngineState {
  const commission = state.config.commissionPerOrder;
  const signedOrderQty = order.side === "BUY" ? order.qty : -order.qty;
  const cashDelta = -signedOrderQty * fillPrice - commission;
  const nextCash = round2(state.cash + cashDelta);

  let nextPosition = state.position ? { ...state.position } : null;
  let nextOpenedAt = state.positionOpenedAt;
  const nextTrades = [...state.trades];

  if (!nextPosition) {
    nextPosition = {
      symbol: order.symbol,
      qty: signedOrderQty,
      avgEntryPrice: fillPrice,
      stopLoss: order.stopLoss,
      takeProfit: order.takeProfit,
    };
    nextOpenedAt = fillTime;
  } else if (Math.sign(nextPosition.qty) === Math.sign(signedOrderQty)) {
    // Scaling into existing direction: weighted average entry
    const totalQty = nextPosition.qty + signedOrderQty;
    const totalCost =
      Math.abs(nextPosition.qty) * nextPosition.avgEntryPrice +
      Math.abs(signedOrderQty) * fillPrice;
    nextPosition.qty = totalQty;
    nextPosition.avgEntryPrice = round2(totalCost / Math.abs(totalQty));
    if (order.stopLoss) nextPosition.stopLoss = order.stopLoss;
    if (order.takeProfit) nextPosition.takeProfit = order.takeProfit;
  } else {
    // Reducing, closing, or reversing position
    const closingQty = Math.min(Math.abs(nextPosition.qty), Math.abs(signedOrderQty));
    const positionDirection = Math.sign(nextPosition.qty); // +1 long, -1 short
    const realizedPnl = round2(
      (fillPrice - nextPosition.avgEntryPrice) * closingQty * positionDirection -
        commission
    );
    const basis = nextPosition.avgEntryPrice * closingQty;
    const returnPct = basis > 0 ? round2((realizedPnl / basis) * 100) : 0;

    nextTrades.unshift({
      id: makeId("trd"),
      symbol: order.symbol,
      side: positionDirection > 0 ? "BUY" : "SELL",
      qty: closingQty,
      entryPrice: nextPosition.avgEntryPrice,
      exitPrice: fillPrice,
      realizedPnl,
      returnPct,
      openedAt: nextOpenedAt || fillTime,
      closedAt: fillTime,
    });

    const remainingQty = nextPosition.qty + signedOrderQty;
    if (remainingQty === 0) {
      nextPosition = null;
      nextOpenedAt = null;
    } else if (Math.sign(remainingQty) === positionDirection) {
      nextPosition.qty = remainingQty;
    } else {
      // Reversed direction
      nextPosition = {
        symbol: order.symbol,
        qty: remainingQty,
        avgEntryPrice: fillPrice,
        stopLoss: order.stopLoss,
        takeProfit: order.takeProfit,
      };
      nextOpenedAt = fillTime;
    }
  }

  const filledOrder: Order = {
    ...order,
    status: "FILLED",
    filledAt: fillTime,
    filledPrice: fillPrice,
  };

  let nextOrders = state.orders.map((o) => (o.id === order.id ? filledOrder : o));
  if (!nextOrders.some((o) => o.id === order.id)) {
    nextOrders = [filledOrder, ...nextOrders];
  }

  // OCO cancellation if this was a bracket exit
  if (order.ocoGroupId) {
    nextOrders = nextOrders.map((o) =>
      o.id !== order.id &&
      o.ocoGroupId === order.ocoGroupId &&
      o.status === "PENDING"
        ? { ...o, status: "CANCELLED", reason: "OCO sibling filled" }
        : o
    );
  }

  // If position closed completely, cancel any leftover closing bracket orders
  if (!nextPosition) {
    nextOrders = nextOrders.map((o) =>
      o.status === "PENDING" && o.isClosingBracket
        ? { ...o, status: "CANCELLED", reason: "Position closed" }
        : o
    );
  }

  // Attach bracket orders if opening/holding a position with SL/TP
  if (nextPosition && !order.isClosingBracket && (order.stopLoss || order.takeProfit)) {
    const ocoGroupId = makeId("oco");
    const exitSide: OrderSide = nextPosition.qty > 0 ? "SELL" : "BUY";
    const absQty = Math.abs(nextPosition.qty);

    // Cancel prior closing brackets before placing updated ones
    nextOrders = nextOrders.map((o) =>
      o.status === "PENDING" && o.isClosingBracket
        ? { ...o, status: "CANCELLED", reason: "Bracket replaced" }
        : o
    );

    if (order.stopLoss) {
      nextOrders.unshift({
        id: makeId("ord"),
        symbol: order.symbol,
        side: exitSide,
        type: "STOP",
        qty: absQty,
        stopPrice: round2(order.stopLoss),
        status: "PENDING",
        createdAt: fillTime,
        ocoGroupId,
        isClosingBracket: true,
      });
    }
    if (order.takeProfit) {
      nextOrders.unshift({
        id: makeId("ord"),
        symbol: order.symbol,
        side: exitSide,
        type: "LIMIT",
        qty: absQty,
        limitPrice: round2(order.takeProfit),
        status: "PENDING",
        createdAt: fillTime,
        ocoGroupId,
        isClosingBracket: true,
      });
    }
  }

  return {
    ...state,
    cash: nextCash,
    position: nextPosition,
    positionOpenedAt: nextOpenedAt,
    orders: nextOrders,
    trades: nextTrades,
    lastError: null,
  };
}

export interface SubmitOrderParams {
  symbol: string;
  side: OrderSide;
  type: OrderType;
  qty: number;
  limitPrice?: number;
  stopPrice?: number;
  stopLoss?: number;
  takeProfit?: number;
}

export function submitOrder(
  state: EngineState,
  currentBar: Bar,
  params: SubmitOrderParams
): EngineState {
  const qty = Math.floor(params.qty);
  if (!Number.isFinite(qty) || qty <= 0) {
    return { ...state, lastError: "Quantity must be a positive whole number." };
  }

  if (params.type === "LIMIT" && (!params.limitPrice || params.limitPrice <= 0)) {
    return { ...state, lastError: "Limit order requires a valid limit price." };
  }
  if (params.type === "STOP" && (!params.stopPrice || params.stopPrice <= 0)) {
    return { ...state, lastError: "Stop order requires a valid stop trigger price." };
  }

  const refPrice =
    params.type === "MARKET"
      ? currentBar.close
      : params.limitPrice || params.stopPrice || currentBar.close;

  // Buying power check (allow closing existing position even if cash is tight; allow 1x equity for new exposure)
  const isReducing =
    state.position !== null &&
    Math.sign(state.position.qty) !== (params.side === "BUY" ? 1 : -1);

  if (!isReducing) {
    const equity = computeEquity(state, currentBar.close);
    const currentExposure = state.position
      ? Math.abs(state.position.qty) * currentBar.close
      : 0;
    const addedExposure = qty * refPrice;
    if (currentExposure + addedExposure > equity * 1.001) {
      return {
        ...state,
        lastError: `Insufficient buying power. Max additional shares at $${refPrice.toFixed(
          2
        )}: ${Math.max(0, Math.floor((equity - currentExposure) / refPrice))}.`,
      };
    }
  }

  const order: Order = {
    id: makeId("ord"),
    symbol: params.symbol,
    side: params.side,
    type: params.type,
    qty,
    limitPrice: params.limitPrice ? round2(params.limitPrice) : undefined,
    stopPrice: params.stopPrice ? round2(params.stopPrice) : undefined,
    stopLoss: params.stopLoss ? round2(params.stopLoss) : undefined,
    takeProfit: params.takeProfit ? round2(params.takeProfit) : undefined,
    status: "PENDING",
    createdAt: String(currentBar.time),
  };

  if (params.type === "MARKET") {
    const fillPrice = applySlippage(
      currentBar.close,
      params.side,
      state.config.slippageBps
    );
    const nextState = executeFill(state, order, fillPrice, String(currentBar.time));
    const equity = computeEquity(nextState, currentBar.close);
    const peakEquity = Math.max(nextState.peakEquity, equity);
    const drawdownPct =
      peakEquity > 0 ? round2(((peakEquity - equity) / peakEquity) * 100) : 0;
    return {
      ...nextState,
      peakEquity,
      maxDrawdownPct: Math.max(nextState.maxDrawdownPct, drawdownPct),
    };
  }

  return {
    ...state,
    orders: [order, ...state.orders],
    lastError: null,
  };
}

export function stepBar(state: EngineState, nextBar: Bar): EngineState {
  let current: EngineState = { ...state, lastError: null };

  // Evaluate pending orders oldest-first
  const pending = [...current.orders]
    .filter((o) => o.status === "PENDING")
    .reverse();

  for (const order of pending) {
    // Re-check if cancelled by OCO earlier in this same bar
    const latestOrder = current.orders.find((o) => o.id === order.id);
    if (!latestOrder || latestOrder.status !== "PENDING") continue;

    let triggeredPrice: number | null = null;

    if (order.type === "LIMIT" && order.limitPrice !== undefined) {
      if (order.side === "BUY" && nextBar.low <= order.limitPrice) {
        triggeredPrice = Math.min(nextBar.open, order.limitPrice);
      } else if (order.side === "SELL" && nextBar.high >= order.limitPrice) {
        triggeredPrice = Math.max(nextBar.open, order.limitPrice);
      }
    } else if (order.type === "STOP" && order.stopPrice !== undefined) {
      if (order.side === "BUY" && nextBar.high >= order.stopPrice) {
        triggeredPrice = Math.max(nextBar.open, order.stopPrice);
      } else if (order.side === "SELL" && nextBar.low <= order.stopPrice) {
        triggeredPrice = Math.min(nextBar.open, order.stopPrice);
      }
    }

    if (triggeredPrice !== null) {
      const fillPrice = applySlippage(
        triggeredPrice,
        order.side,
        current.config.slippageBps
      );
      current = executeFill(current, order, fillPrice, String(nextBar.time));
    }
  }

  const equity = computeEquity(current, nextBar.close);
  const peakEquity = Math.max(current.peakEquity, equity);
  const drawdownPct =
    peakEquity > 0 ? round2(((peakEquity - equity) / peakEquity) * 100) : 0;
  const maxDrawdownPct = Math.max(current.maxDrawdownPct, drawdownPct);

  return {
    ...current,
    peakEquity,
    maxDrawdownPct,
    equityHistory: [
      ...current.equityHistory,
      { time: String(nextBar.time), equity, drawdownPct },
    ],
  };
}

export function closePositionMarket(
  state: EngineState,
  currentBar: Bar
): EngineState {
  if (!state.position) return state;
  const exitSide: OrderSide = state.position.qty > 0 ? "SELL" : "BUY";
  return submitOrder(state, currentBar, {
    symbol: state.position.symbol,
    side: exitSide,
    type: "MARKET",
    qty: Math.abs(state.position.qty),
  });
}

export function cancelOrder(state: EngineState, orderId: string): EngineState {
  return {
    ...state,
    orders: state.orders.map((o) =>
      o.id === orderId && o.status === "PENDING"
        ? { ...o, status: "CANCELLED", reason: "Cancelled by trader" }
        : o
    ),
  };
}

export function computePerformanceMetrics(
  state: EngineState,
  markPrice: number
): PerformanceMetrics {
  const trades = state.trades;
  const totalTrades = trades.length;
  const wins = trades.filter((t) => t.realizedPnl > 0);
  const losses = trades.filter((t) => t.realizedPnl <= 0);

  const grossProfit = wins.reduce((s, t) => s + t.realizedPnl, 0);
  const grossLoss = Math.abs(losses.reduce((s, t) => s + t.realizedPnl, 0));

  const winRatePct =
    totalTrades > 0 ? round2((wins.length / totalTrades) * 100) : 0;
  const profitFactor =
    grossLoss > 0 ? round2(grossProfit / grossLoss) : grossProfit > 0 ? 99.9 : 0;
  const netRealizedPnl = round2(
    trades.reduce((s, t) => s + t.realizedPnl, 0)
  );
  const expectancy =
    totalTrades > 0 ? round2(netRealizedPnl / totalTrades) : 0;
  const avgWin = wins.length > 0 ? round2(grossProfit / wins.length) : 0;
  const avgLoss = losses.length > 0 ? round2(grossLoss / losses.length) : 0;

  const equity = computeEquity(state, markPrice);
  const totalReturnPct = round2(
    ((equity - state.config.startingCash) / state.config.startingCash) * 100
  );

  return {
    totalTrades,
    winRatePct,
    profitFactor,
    expectancy,
    avgWin,
    avgLoss,
    totalReturnPct,
    maxDrawdownPct: state.maxDrawdownPct,
    netRealizedPnl,
  };
}
