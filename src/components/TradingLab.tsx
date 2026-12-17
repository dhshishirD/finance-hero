"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  X,
  ShieldCheck,
  Download,
  Award,
  CheckCircle2,
  Circle,
  AlertTriangle,
  RefreshCw,
  Search,
  Volume2,
  VolumeX,
  Target,
} from "lucide-react";
import { MARKET_REGIMES, getRegimeById } from "@/data/marketRegimes";
import { TRADING_MISSIONS, TradingMission } from "@/data/tradingMissions";
import {
  playCelebrationChord,
  playOrderChime,
  playRiskAlert,
  playTickCue,
} from "@/lib/soundEngine";
import { CelebrationEvent, CelebrationPetals } from "./CelebrationPetals";
import {
  cancelOrder,
  closePositionMarket,
  computeEquity,
  computePerformanceMetrics,
  computeUnrealizedPnl,
  createInitialState,
  stepBar,
  submitOrder,
} from "@/engine/tradingEngine";
import { computeLatestRSI } from "@/engine/indicators";
import {
  auditTradingSession,
  computeMasteryProgress,
  detectBehavioralBiases,
  diagnoseTrade,
} from "@/engine/tradeCoach";
import { Bar, EngineState, OrderSide, OrderType } from "@/engine/types";
import { CandlestickChart } from "./CandlestickChart";
import { MasteryCertificate } from "./MasteryCertificate";

interface TradingLabProps {
  initialRegimeId?: string;
}

type LiveInterval = "5m" | "15m" | "1h" | "1d";

interface WatchlistItem {
  symbol: string;
  price: number;
  changePct: number;
  marketState: string;
}

interface LifetimeProgress {
  totalTrades: number;
  bestCredits: number;
  symbolsPracticed: string[];
}

interface LiveMarketPayload {
  symbol: string;
  name: string;
  currency: string;
  exchange: string;
  marketState: string;
  interval?: LiveInterval;
  price: number;
  previousClose: number;
  fetchedAt: string;
  bars: Bar[];
}

const STORAGE_PREFIX = "fh_sim_v1_";
const LIVE_STORAGE_PREFIX = "fh_live_v1_";
const LIFETIME_STORAGE_KEY = "fh_lifetime_v1";
const MISSIONS_STORAGE_KEY = "fh_missions_v1";
const SOUND_STORAGE_KEY = "fh_sound_v1";
const POPULAR_TICKERS = ["SPY", "QQQ", "AAPL", "NVDA", "MSFT", "TSLA", "GLD", "BTC-USD"];
const LIVE_INTERVALS: Array<{ id: LiveInterval; label: string }> = [
  { id: "5m", label: "5m" },
  { id: "15m", label: "15m" },
  { id: "1h", label: "1H" },
  { id: "1d", label: "1D" },
];

export function TradingLab({ initialRegimeId }: TradingLabProps) {
  const [mode, setMode] = useState<"live" | "replay">(
    initialRegimeId ? "replay" : "live"
  );

  // Historical Replay state
  const [regimeId, setRegimeId] = useState<string>(
    getRegimeById(initialRegimeId).id
  );
  const regime = useMemo(() => getRegimeById(regimeId), [regimeId]);
  const [barIndex, setBarIndex] = useState<number>(regime.warmupCount);

  // Live Real Market state
  const [liveSymbol, setLiveSymbol] = useState<string>("SPY");
  const [tickerInput, setTickerInput] = useState<string>("SPY");
  const [liveInterval, setLiveInterval] = useState<LiveInterval>("15m");
  const [liveData, setLiveData] = useState<LiveMarketPayload | null>(null);
  const [liveLoading, setLiveLoading] = useState<boolean>(false);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [autoRefresh, setAutoRefresh] = useState<boolean>(true);
  const [priceFlash, setPriceFlash] = useState<"up" | "down" | null>(null);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [lifetime, setLifetime] = useState<LifetimeProgress>({
    totalTrades: 0,
    bestCredits: 0,
    symbolsPracticed: [],
  });
  const prevPriceRef = useRef<number | null>(null);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [showMissions, setShowMissions] = useState<boolean>(false);
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  const [celebration, setCelebration] = useState<CelebrationEvent | null>(null);
  const prevTradesLenRef = useRef<number>(0);
  const prevRankRef = useRef<string>("");

  const [engineState, setEngineState] = useState<EngineState>(() =>
    createInitialState({}, regime.bars[regime.warmupCount])
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState<number>(700);
  const [showSma20, setShowSma20] = useState(true);
  const [showEma50, setShowEma50] = useState(true);
  const [showBollinger, setShowBollinger] = useState(false);
  const [startingCash, setStartingCash] = useState<number>(100_000);
  const [showMasteryDetails, setShowMasteryDetails] = useState(false);
  const [activeTab, setActiveTab] = useState<"orders" | "trades" | "metrics">(
    "orders"
  );

  // Order ticket state
  const [side, setSide] = useState<OrderSide>("BUY");
  const [orderType, setOrderType] = useState<OrderType>("MARKET");
  const [qtyInput, setQtyInput] = useState<string>("50");
  const [limitPriceInput, setLimitPriceInput] = useState<string>("");
  const [stopPriceInput, setStopPriceInput] = useState<string>("");
  const [stopLossInput, setStopLossInput] = useState<string>("");
  const [takeProfitInput, setTakeProfitInput] = useState<string>("");

  const fetchLiveMarket = useCallback(
    async (
      symbolToFetch: string,
      isBackgroundRefresh = false,
      intervalToFetch: LiveInterval = liveInterval
    ) => {
      if (!isBackgroundRefresh) setLiveLoading(true);
      setLiveError(null);
      try {
        const res = await fetch(
          `/api/market?symbol=${encodeURIComponent(symbolToFetch)}&interval=${intervalToFetch}`
        );
        const data = (await res.json()) as LiveMarketPayload & { error?: string };
        if (!res.ok || !data.bars || data.bars.length === 0) {
          setLiveError(data.error || `Unable to load ${symbolToFetch}.`);
          return;
        }
        if (
          isBackgroundRefresh &&
          prevPriceRef.current !== null &&
          data.price !== prevPriceRef.current
        ) {
          const dir = data.price > prevPriceRef.current ? "up" : "down";
          setPriceFlash(dir);
          playTickCue(dir, soundEnabled);
          if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
          flashTimerRef.current = setTimeout(() => setPriceFlash(null), 700);
        }
        prevPriceRef.current = data.price;
        setLiveData(data);
        const latestBar = data.bars[data.bars.length - 1];
        if (isBackgroundRefresh) {
          setEngineState((s) => stepBar(s, latestBar));
        }
      } catch {
        setLiveError("Network error fetching live market feed.");
      } finally {
        if (!isBackgroundRefresh) setLiveLoading(false);
      }
    },
    [liveInterval, soundEnabled]
  );

  // Load lifetime progress, missions, and sound preference once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LIFETIME_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LifetimeProgress;
        if (parsed && typeof parsed.totalTrades === "number") {
          setLifetime(parsed);
        }
      }
      const mRaw = localStorage.getItem(MISSIONS_STORAGE_KEY);
      if (mRaw) {
        const mParsed = JSON.parse(mRaw);
        if (Array.isArray(mParsed)) setCompletedMissions(mParsed);
      }
      const sRaw = localStorage.getItem(SOUND_STORAGE_KEY);
      if (sRaw === "false") setSoundEnabled(false);
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Load persisted session when mode, regime, or live symbol changes
  useEffect(() => {
    setIsPlaying(false);
    if (mode === "live") {
      prevPriceRef.current = null;
      fetchLiveMarket(liveSymbol, false, liveInterval);
      const key = `${LIVE_STORAGE_PREFIX}${liveSymbol}`;
      try {
        const saved = localStorage.getItem(key);
        if (saved) {
          const parsed = JSON.parse(saved) as { engineState: EngineState };
          if (parsed?.engineState) {
            setEngineState(parsed.engineState);
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }
      setEngineState(createInitialState({ startingCash }));
      return;
    }

    const key = `${STORAGE_PREFIX}${regime.id}`;
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          barIndex: number;
          engineState: EngineState;
        };
        if (
          parsed &&
          typeof parsed.barIndex === "number" &&
          parsed.barIndex >= regime.warmupCount &&
          parsed.barIndex < regime.bars.length
        ) {
          setBarIndex(parsed.barIndex);
          setEngineState(parsed.engineState);
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }
    setBarIndex(regime.warmupCount);
    setEngineState(
      createInitialState({ startingCash }, regime.bars[regime.warmupCount])
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, regime, liveSymbol, fetchLiveMarket]);

  // Save session state
  useEffect(() => {
    try {
      if (mode === "live") {
        localStorage.setItem(
          `${LIVE_STORAGE_PREFIX}${liveSymbol}`,
          JSON.stringify({ engineState })
        );
      } else {
        localStorage.setItem(
          `${STORAGE_PREFIX}${regime.id}`,
          JSON.stringify({ barIndex, engineState })
        );
      }
    } catch {
      // Ignore quota errors
    }
  }, [mode, liveSymbol, regime.id, barIndex, engineState]);

  const fetchWatchlist = useCallback(async () => {
    try {
      const res = await fetch("/api/watchlist");
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data?.items)) {
        setWatchlist(data.items);
      }
    } catch {
      // Ignore transient background watchlist errors
    }
  }, []);

  // Auto-refresh live feed every 5s (plus watchlist)
  useEffect(() => {
    if (mode !== "live") return;
    fetchWatchlist();
    if (!autoRefresh) return;
    const timer = setInterval(() => {
      fetchLiveMarket(liveSymbol, true);
      fetchWatchlist();
    }, 5_000);
    return () => clearInterval(timer);
  }, [mode, autoRefresh, liveSymbol, fetchLiveMarket, fetchWatchlist]);

  const visibleBars = useMemo(() => {
    if (mode === "live") {
      return liveData?.bars && liveData.bars.length > 0
        ? liveData.bars
        : regime.bars.slice(0, regime.warmupCount + 1);
    }
    return regime.bars.slice(0, barIndex + 1);
  }, [mode, liveData, regime.bars, regime.warmupCount, barIndex]);

  const currentBar = visibleBars[visibleBars.length - 1];
  const activeSymbol =
    mode === "live" ? liveData?.symbol || liveSymbol : regime.symbol;
  const isAtEnd = mode === "replay" && barIndex >= regime.bars.length - 1;

  // Replay timer
  useEffect(() => {
    if (!isPlaying || isAtEnd) {
      if (isAtEnd && isPlaying) setIsPlaying(false);
      return;
    }
    const timer = setInterval(() => {
      setBarIndex((prev) => {
        const next = prev + 1;
        if (next >= regime.bars.length) {
          setIsPlaying(false);
          return prev;
        }
        setEngineState((s) => stepBar(s, regime.bars[next]));
        return next;
      });
    }, speedMs);

    return () => clearInterval(timer);
  }, [isPlaying, isAtEnd, speedMs, regime.bars]);

  const handleStep = () => {
    if (isAtEnd) return;
    const next = barIndex + 1;
    setBarIndex(next);
    setEngineState((s) => stepBar(s, regime.bars[next]));
  };

  const handleReset = (customCash?: number) => {
    const cashToUse = customCash ?? startingCash;
    setIsPlaying(false);
    if (mode === "live") {
      setEngineState(createInitialState({ startingCash: cashToUse }, currentBar));
      return;
    }
    setBarIndex(regime.warmupCount);
    setEngineState(
      createInitialState({ startingCash: cashToUse }, regime.bars[regime.warmupCount])
    );
  };

  const handleStartingCashChange = (nextCash: number) => {
    setStartingCash(nextCash);
    handleReset(nextCash);
  };

  const equity = computeEquity(engineState, currentBar.close);
  const unrealized = computeUnrealizedPnl(engineState, currentBar.close);
  const metrics = computePerformanceMetrics(engineState, currentBar.close);
  const rsi14 = useMemo(() => computeLatestRSI(visibleBars, 14), [visibleBars]);
  const audit = useMemo(
    () => auditTradingSession(engineState, metrics),
    [engineState, metrics]
  );
  const behavioralBiases = useMemo(
    () => detectBehavioralBiases(engineState, metrics),
    [engineState, metrics]
  );

  const startBarPrice =
    mode === "live"
      ? visibleBars[0]?.close ?? currentBar.close
      : regime.bars[regime.warmupCount]?.close ?? currentBar.close;
  const buyAndHoldReturnPct =
    startBarPrice > 0
      ? Number((((currentBar.close - startBarPrice) / startBarPrice) * 100).toFixed(2))
      : 0;
  const alphaVsBenchmark = Number(
    (metrics.totalReturnPct - buyAndHoldReturnPct).toFixed(2)
  );
  const mastery = useMemo(
    () => computeMasteryProgress(engineState, metrics, alphaVsBenchmark),
    [engineState, metrics, alphaVsBenchmark]
  );

  // Persist lifetime practice progress across all symbols & regimes
  useEffect(() => {
    const activeName = mode === "live" ? liveSymbol : regime.id;
    setLifetime((prev) => {
      const hasSymbol = prev.symbolsPracticed.includes(activeName);
      const nextSymbols =
        engineState.trades.length > 0 && !hasSymbol
          ? [...prev.symbolsPracticed, activeName]
          : prev.symbolsPracticed;
      const nextTotalTrades = Math.max(prev.totalTrades, engineState.trades.length);
      const nextBestCredits = Math.max(prev.bestCredits, mastery.credits);
      if (
        nextTotalTrades === prev.totalTrades &&
        nextBestCredits === prev.bestCredits &&
        nextSymbols.length === prev.symbolsPracticed.length
      ) {
        return prev;
      }
      const updated: LifetimeProgress = {
        totalTrades: nextTotalTrades,
        bestCredits: nextBestCredits,
        symbolsPracticed: nextSymbols,
      };
      try {
        localStorage.setItem(LIFETIME_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  }, [engineState.trades.length, mastery.credits, mode, liveSymbol, regime.id]);
  const latestTradeDiagnosis = useMemo(() => {
    if (engineState.trades.length === 0) return null;
    return diagnoseTrade(
      engineState.trades[0],
      engineState.orders,
      engineState.config.startingCash
    );
  }, [engineState.trades, engineState.orders, engineState.config.startingCash]);

  // Trigger Celebration Petals + Winner Sound on disciplined wins, rank-ups, and mission clears
  useEffect(() => {
    const newlyCompleted = TRADING_MISSIONS.filter(
      (m) =>
        !completedMissions.includes(m.id) &&
        m.checkCompleted({
          state: engineState,
          metrics,
          alphaVsBenchmark,
          mode,
          regimeId,
        })
    );

    if (newlyCompleted.length > 0) {
      const updated = [
        ...completedMissions,
        ...newlyCompleted.map((m) => m.id),
      ];
      setCompletedMissions(updated);
      try {
        localStorage.setItem(MISSIONS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      playCelebrationChord(soundEnabled);
      setCelebration({
        id: Date.now(),
        title: `Mission ${newlyCompleted[0].number} Cleared`,
        subtitle: `${newlyCompleted[0].title} (+${newlyCompleted[0].creditsReward} Credits)`,
      });
    } else if (
      prevRankRef.current &&
      prevRankRef.current !== mastery.rankTitle &&
      engineState.trades.length > 0
    ) {
      playCelebrationChord(soundEnabled);
      setCelebration({
        id: Date.now(),
        title: "New Rank Unlocked",
        subtitle: `You are now ${mastery.rankTitle} (${mastery.credits} Credits).`,
      });
    } else if (engineState.trades.length > prevTradesLenRef.current) {
      const newestTrade = engineState.trades[0];
      if (newestTrade && newestTrade.realizedPnl > 0 && latestTradeDiagnosis?.verdict === "GOOD") {
        playCelebrationChord(soundEnabled);
        setCelebration({
          id: Date.now(),
          title: "Disciplined Win",
          subtitle: `+$${newestTrade.realizedPnl.toFixed(2)} — ${latestTradeDiagnosis.label}`,
        });
      } else if (latestTradeDiagnosis?.verdict === "MISTAKE") {
        playRiskAlert(soundEnabled);
      }
    }

    prevTradesLenRef.current = engineState.trades.length;
    prevRankRef.current = mastery.rankTitle;
  }, [
    engineState,
    metrics,
    alphaVsBenchmark,
    mode,
    regimeId,
    mastery.rankTitle,
    mastery.credits,
    latestTradeDiagnosis,
    completedMissions,
    soundEnabled,
  ]);

  // Pre-trade risk preview calculation
  const previewQty = Math.max(0, Math.floor(Number(qtyInput) || 0));
  const previewEntry =
    orderType === "LIMIT"
      ? Number(limitPriceInput) || currentBar.close
      : orderType === "STOP"
      ? Number(stopPriceInput) || currentBar.close
      : currentBar.close;
  const previewNotional = previewQty * previewEntry;
  const previewConcPct = equity > 0 ? (previewNotional / equity) * 100 : 0;
  const previewSl = Number(stopLossInput);
  const previewRiskDollars =
    Number.isFinite(previewSl) && previewSl > 0
      ? Math.abs(previewEntry - previewSl) * previewQty
      : null;
  const previewRiskPct =
    previewRiskDollars !== null && equity > 0
      ? (previewRiskDollars / equity) * 100
      : null;

  const exportTradesCsv = () => {
    if (engineState.trades.length === 0) return;
    const headers = [
      "Symbol",
      "Direction",
      "Qty",
      "EntryPrice",
      "ExitPrice",
      "RealizedPnL",
      "ReturnPct",
      "OpenedAt",
      "ClosedAt",
    ];
    const rows = engineState.trades.map((t) => [
      t.symbol,
      t.side === "BUY" ? "LONG" : "SHORT",
      t.qty,
      t.entryPrice.toFixed(2),
      t.exitPrice.toFixed(2),
      t.realizedPnl.toFixed(2),
      t.returnPct.toFixed(2),
      t.openedAt,
      t.closedAt,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `finance-hero-${activeSymbol.toLowerCase()}-trades.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const applyRiskSizer = (riskPct: number) => {
    const sl = parseFloat(stopLossInput);
    const entryRef =
      orderType === "LIMIT"
        ? parseFloat(limitPriceInput) || currentBar.close
        : orderType === "STOP"
        ? parseFloat(stopPriceInput) || currentBar.close
        : currentBar.close;

    const riskDollars = equity * (riskPct / 100);
    const perShareRisk =
      Number.isFinite(sl) && sl > 0
        ? Math.abs(entryRef - sl)
        : entryRef * 0.02; // fallback 2% stop distance

    if (perShareRisk > 0) {
      const shares = Math.max(1, Math.floor(riskDollars / perShareRisk));
      setQtyInput(String(shares));
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Number(qtyInput);
    const limitPrice = limitPriceInput ? Number(limitPriceInput) : undefined;
    const stopPrice = stopPriceInput ? Number(stopPriceInput) : undefined;
    const stopLoss = stopLossInput ? Number(stopLossInput) : undefined;
    const takeProfit = takeProfitInput ? Number(takeProfitInput) : undefined;

    playOrderChime(side, soundEnabled);
    setEngineState((s) =>
      submitOrder(s, currentBar, {
        symbol: activeSymbol,
        side,
        type: orderType,
        qty,
        limitPrice,
        stopPrice,
        stopLoss,
        takeProfit,
      })
    );
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      if (next) playOrderChime("BUY", true);
      return next;
    });
  };

  const launchMission = (mission: TradingMission) => {
    if (mission.recommendedMode === "live") {
      setMode("live");
      if (mission.recommendedSymbol) {
        setTickerInput(mission.recommendedSymbol);
        setLiveSymbol(mission.recommendedSymbol);
      }
    } else {
      setMode("replay");
      if (mission.recommendedRegimeId) {
        setRegimeId(mission.recommendedRegimeId);
      }
    }
  };

  const pendingOrders = engineState.orders.filter((o) => o.status === "PENDING");

  return (
    <div className="space-y-6">
      <CelebrationPetals
        event={celebration}
        onDone={() => setCelebration(null)}
      />
      {/* Zero-to-Hero Mastery Strip */}
      <div className="rounded-xl border border-hairline bg-paper p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-brass">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif text-base font-medium text-ink">
                  {mastery.rankTitle}
                </span>
                <span className="rounded bg-alabaster border border-hairline px-2 py-0.5 font-mono text-[11px] font-medium text-navy tabular-nums">
                  {mastery.credits} Credits
                </span>
                {(lifetime.bestCredits > 0 || lifetime.symbolsPracticed.length > 0) && (
                  <span className="rounded bg-forest/10 border border-forest/20 px-2 py-0.5 font-mono text-[11px] font-medium text-forest tabular-nums">
                    Best: {lifetime.bestCredits} Cr · {lifetime.symbolsPracticed.length} Markets
                  </span>
                )}
              </div>
              <p className="text-xs text-slateInk">{mastery.nextGoal}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={toggleSound}
              title={soundEnabled ? "Mute Market Sounds" : "Enable Market Sounds"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-alabaster px-2.5 py-1.5 text-xs font-medium text-slateInk hover:border-navy hover:text-ink"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-forest" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-mutedInk" />
              )}
              {soundEnabled ? "Sound On" : "Muted"}
            </button>
            <button
              type="button"
              onClick={() => setShowMissions((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-alabaster px-3 py-1.5 text-xs font-medium text-navy hover:border-navy"
            >
              <Target className="h-3.5 w-3.5 text-brass" />
              Missions ({completedMissions.length}/{TRADING_MISSIONS.length})
            </button>
            <button
              type="button"
              onClick={() => setShowMasteryDetails((v) => !v)}
              className="rounded-lg border border-hairline bg-alabaster px-3 py-1.5 text-xs font-medium text-navy hover:border-navy"
            >
              {showMasteryDetails ? "Hide Roadmap" : "Checklist"}
            </button>
          </div>
        </div>

        {showMissions && (
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-hairline pt-4 md:grid-cols-2 lg:grid-cols-3">
            {TRADING_MISSIONS.map((m) => {
              const done = completedMissions.includes(m.id);
              return (
                <div
                  key={m.id}
                  className={`flex flex-col justify-between rounded-lg border p-3 text-xs ${
                    done
                      ? "border-forest/30 bg-forest/5 text-ink"
                      : "border-hairline bg-alabaster text-slateInk"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                        ) : (
                          <Circle className="h-4 w-4 text-mutedInk shrink-0" />
                        )}
                        #{m.number} {m.title}
                      </span>
                      <span className="font-mono text-[11px] text-brass">
                        +{m.creditsReward} Cr
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slateInk">
                      {m.goalSummary}
                    </p>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-mutedInk">
                      {m.recommendedMode === "live"
                        ? `Live · ${m.recommendedSymbol}`
                        : "Historical Replay"}
                    </span>
                    {!done && (
                      <button
                        type="button"
                        onClick={() => launchMission(m)}
                        className="rounded border border-navy/30 bg-paper px-2 py-0.5 text-[11px] font-medium text-navy hover:bg-navy hover:text-white transition"
                      >
                        Launch →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {showMasteryDetails && (
          <div className="mt-4 grid grid-cols-1 gap-2 border-t border-hairline pt-4 sm:grid-cols-2">
            {mastery.milestones.map((m) => (
              <div
                key={m.id}
                className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${
                  m.done
                    ? "border-forest/30 bg-forest/5 text-ink"
                    : "border-hairline bg-alabaster text-slateInk"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {m.done ? (
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                  ) : (
                    <Circle className="h-4 w-4 text-mutedInk shrink-0" />
                  )}
                  {m.title}
                </span>
                <span className="font-mono text-[11px] text-brass">+{m.credits}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mode Switcher & Market Controls */}
      <div className="space-y-4 rounded-xl border border-hairline bg-alabaster p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="inline-flex rounded-lg border border-hairline bg-paper p-1 self-start">
            <button
              type="button"
              onClick={() => setMode("live")}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                mode === "live"
                  ? "bg-navy text-white"
                  : "text-slateInk hover:text-ink"
              }`}
            >
              Live Real Market
            </button>
            <button
              type="button"
              onClick={() => setMode("replay")}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                mode === "replay"
                  ? "bg-navy text-white"
                  : "text-slateInk hover:text-ink"
              }`}
            >
              Historical Replay (8 Regimes)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={startingCash}
              onChange={(e) => handleStartingCashChange(Number(e.target.value))}
              title="Virtual Practice Capital"
              className="rounded-lg border border-hairline bg-paper px-2.5 py-2 font-mono text-xs text-slateInk"
            >
              <option value={10000}>$10k Capital</option>
              <option value={50000}>$50k Capital</option>
              <option value={100000}>$100k Capital</option>
              <option value={250000}>$250k Capital</option>
              <option value={1000000}>$1M Capital</option>
            </select>

            <button
              type="button"
              onClick={() => handleReset()}
              className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-paper px-3 py-2 text-xs text-slateInk transition hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {mode === "live" ? (
          <>
          <div className="flex flex-col gap-3 border-t border-hairline pt-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {POPULAR_TICKERS.map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => {
                    setTickerInput(sym);
                    setLiveSymbol(sym);
                  }}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition ${
                    liveSymbol === sym
                      ? "bg-navy text-white"
                      : "border border-hairline bg-paper text-slateInk hover:border-navy hover:text-ink"
                  }`}
                >
                  {sym}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const clean = tickerInput.trim().toUpperCase();
                  if (clean) setLiveSymbol(clean);
                }}
                className="flex items-center gap-1.5"
              >
                <input
                  type="text"
                  value={tickerInput}
                  onChange={(e) => setTickerInput(e.target.value.toUpperCase())}
                  placeholder="Ticker (e.g. AMZN)"
                  className="w-32 rounded-lg border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs uppercase focus:border-navy focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-lg bg-navy px-3 py-1.5 text-xs font-medium text-white hover:bg-navy/90"
                >
                  <Search className="h-3 w-3" />
                  Load
                </button>
              </form>

              <button
                type="button"
                onClick={() => fetchLiveMarket(liveSymbol, false)}
                disabled={liveLoading}
                className="inline-flex items-center gap-1 rounded-lg border border-hairline bg-paper px-2.5 py-1.5 text-xs text-slateInk hover:text-ink disabled:opacity-50"
              >
                <RefreshCw className={`h-3 w-3 ${liveLoading ? "animate-spin" : ""}`} />
                Refresh
              </button>

              <div className="inline-flex rounded-lg border border-hairline bg-paper p-0.5">
                {LIVE_INTERVALS.map((tf) => (
                  <button
                    key={tf.id}
                    type="button"
                    onClick={() => {
                      setLiveInterval(tf.id);
                      fetchLiveMarket(liveSymbol, false, tf.id);
                    }}
                    className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition ${
                      liveInterval === tf.id
                        ? "bg-navy text-white"
                        : "text-slateInk hover:text-ink"
                    }`}
                  >
                    {tf.label}
                  </button>
                ))}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-slateInk">
                <input
                  type="checkbox"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                  className="accent-navy"
                />
                {autoRefresh && (
                  <span className="h-1.5 w-1.5 rounded-full bg-forest animate-pulse" />
                )}
                5s Live
              </label>
            </div>
          </div>
          {watchlist.length > 0 && (
            <div className="col-span-full flex flex-wrap items-center gap-2 border-t border-hairline/70 pt-2.5">
              <span className="text-[11px] font-medium uppercase tracking-wider text-mutedInk mr-1">
                Live Watchlist
              </span>
              {watchlist.map((item) => {
                const isSelected = liveSymbol === item.symbol;
                const up = item.changePct >= 0;
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => {
                      setTickerInput(item.symbol);
                      setLiveSymbol(item.symbol);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition ${
                      isSelected
                        ? "border-navy bg-navy/5 text-ink font-medium"
                        : "border-hairline bg-paper text-slateInk hover:border-navy/50 hover:text-ink"
                    }`}
                  >
                    <span className="font-mono font-semibold text-ink">{item.symbol}</span>
                    <span className="font-mono tabular-nums text-ink">
                      ${item.price.toFixed(2)}
                    </span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        up ? "text-forest" : "text-crimson"
                      }`}
                    >
                      {up ? "+" : ""}
                      {item.changePct.toFixed(2)}%
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </>
        ) : (
          <div className="flex flex-col gap-3 border-t border-hairline pt-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <label className="text-xs font-medium uppercase tracking-wider text-mutedInk">
                Regime
              </label>
              <select
                value={regimeId}
                onChange={(e) => setRegimeId(e.target.value)}
                className="rounded-lg border border-hairline bg-paper px-3 py-1.5 text-xs font-medium text-ink focus:border-navy focus:outline-none"
              >
                {MARKET_REGIMES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.symbol} — {r.name} ({r.era})
                  </option>
                ))}
              </select>
              <span className="text-xs text-slateInk hidden sm:inline">
                {regime.lessonFocus}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                disabled={isAtEnd}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3 py-1.5 text-xs font-medium text-white transition hover:bg-navy/90 disabled:opacity-40"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isPlaying ? "Pause" : "Play"}
              </button>

              <button
                type="button"
                onClick={handleStep}
                disabled={isAtEnd || isPlaying}
                className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-paper px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-alabaster disabled:opacity-40"
              >
                <SkipForward className="h-3.5 w-3.5" />
                Step +1 Day
              </button>

              <select
                value={speedMs}
                onChange={(e) => setSpeedMs(Number(e.target.value))}
                className="rounded-lg border border-hairline bg-paper px-2.5 py-1.5 text-xs text-slateInk"
              >
                <option value={900}>1x Speed</option>
                <option value={350}>3x Speed</option>
                <option value={120}>8x Speed</option>
              </select>
            </div>
          </div>
        )}

        {mode === "live" && liveError && (
          <p className="rounded-lg border border-crimson/25 bg-crimson/5 px-3 py-2 text-xs text-crimson">
            {liveError}
          </p>
        )}
      </div>

      {/* Account Telemetry Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        <MetricTile label="Total Equity" value={`$${equity.toLocaleString("en-US", { minimumFractionDigits: 2 })}`} />
        <MetricTile
          label="Total Return"
          value={`${metrics.totalReturnPct >= 0 ? "+" : ""}${metrics.totalReturnPct}%`}
          tone={metrics.totalReturnPct >= 0 ? "positive" : "negative"}
        />
        <MetricTile
          label="Unrealized P&L"
          value={`${unrealized >= 0 ? "+" : ""}$${unrealized.toFixed(2)}`}
          tone={unrealized > 0 ? "positive" : unrealized < 0 ? "negative" : "neutral"}
        />
        <MetricTile
          label="Win Rate"
          value={metrics.totalTrades > 0 ? `${metrics.winRatePct}%` : "—"}
        />
        <MetricTile
          label="Profit Factor"
          value={metrics.totalTrades > 0 ? String(metrics.profitFactor) : "—"}
        />
        <MetricTile
          label="Max Drawdown"
          value={`-${metrics.maxDrawdownPct.toFixed(2)}%`}
          tone={metrics.maxDrawdownPct > 10 ? "negative" : "neutral"}
        />
      </div>

      {/* Chart + Order Ticket */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          {/* Bar Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="font-serif text-lg font-medium text-ink">
                {activeSymbol}
              </span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-sm font-medium tabular-nums transition-colors duration-300 ${
                  priceFlash === "up"
                    ? "bg-forest/15 text-forest"
                    : priceFlash === "down"
                    ? "bg-crimson/15 text-crimson"
                    : "text-ink"
                }`}
              >
                ${currentBar.close.toFixed(2)}
              </span>
              <span className="inline-flex w-full flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-[11px] text-mutedInk tabular-nums sm:w-auto">
                <span>O {currentBar.open.toFixed(2)}</span>
                <span>H {currentBar.high.toFixed(2)}</span>
                <span>L {currentBar.low.toFixed(2)}</span>
                <span>C {currentBar.close.toFixed(2)}</span>
              </span>
              {mode === "live" && liveData ? (
                <>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      liveData.price >= liveData.previousClose
                        ? "text-forest"
                        : "text-crimson"
                    }`}
                  >
                    {liveData.price >= liveData.previousClose ? "+" : ""}
                    {(liveData.price - liveData.previousClose).toFixed(2)} (
                    {liveData.previousClose > 0
                      ? (
                          ((liveData.price - liveData.previousClose) /
                            liveData.previousClose) *
                          100
                        ).toFixed(2)
                      : "0.00"}
                    %)
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded border border-hairline bg-alabaster px-2 py-0.5 text-[10px] font-medium text-slateInk">
                    {liveData.marketState === "REGULAR" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-forest fh-beacon" />
                    )}
                    {liveData.marketState === "REGULAR"
                      ? "LIVE MARKET"
                      : "LAST CLOSE"}{" "}
                    · {liveData.name}
                  </span>
                </>
              ) : (
                <span className="text-xs text-mutedInk tabular-nums">
                  {currentBar.time} · Bar {barIndex - regime.warmupCount + 1} /{" "}
                  {regime.bars.length - regime.warmupCount}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs">
              {rsi14 !== null && (
                <span
                  className={`rounded border border-hairline px-2 py-0.5 font-mono tabular-nums ${
                    rsi14 >= 70
                      ? "bg-crimson/10 text-crimson"
                      : rsi14 <= 30
                      ? "bg-forest/10 text-forest"
                      : "bg-alabaster text-slateInk"
                  }`}
                >
                  RSI(14): {rsi14}
                </span>
              )}
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-slateInk">
                <input
                  type="checkbox"
                  checked={showSma20}
                  onChange={(e) => setShowSma20(e.target.checked)}
                  className="accent-navy"
                />
                SMA 20
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-slateInk">
                <input
                  type="checkbox"
                  checked={showEma50}
                  onChange={(e) => setShowEma50(e.target.checked)}
                  className="accent-brass"
                />
                EMA 50
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-slateInk">
                <input
                  type="checkbox"
                  checked={showBollinger}
                  onChange={(e) => setShowBollinger(e.target.checked)}
                  className="accent-navy"
                />
                BB(20)
              </label>
            </div>
          </div>

          <CandlestickChart
            bars={visibleBars}
            position={engineState.position}
            orders={engineState.orders}
            showSma20={showSma20}
            showEma50={showEma50}
            showBollinger={showBollinger}
          />

          {/* Instant Latest-Trade Feedback Banner */}
          {latestTradeDiagnosis && (
            <div
              className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-xs ${
                latestTradeDiagnosis.verdict === "GOOD"
                  ? "border-forest/30 bg-forest/5 text-ink"
                  : latestTradeDiagnosis.verdict === "MIXED"
                  ? "border-brass/40 bg-alabaster text-ink"
                  : "border-crimson/30 bg-crimson/5 text-ink"
              }`}
            >
              {latestTradeDiagnosis.verdict === "GOOD" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-forest mt-0.5" />
              ) : (
                <AlertTriangle
                  className={`h-4 w-4 shrink-0 mt-0.5 ${
                    latestTradeDiagnosis.verdict === "MIXED"
                      ? "text-brass"
                      : "text-crimson"
                  }`}
                />
              )}
              <div>
                <span className="font-semibold">
                  Last Trade Coach — {latestTradeDiagnosis.label}:
                </span>{" "}
                <span className="text-slateInk">{latestTradeDiagnosis.detail}</span>
              </div>
            </div>
          )}

          {/* Active Position Bar */}
          {engineState.position && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-hairline bg-alabaster px-4 py-3">
              <div className="flex flex-wrap items-center gap-5 text-sm">
                <span
                  className={`rounded px-2 py-0.5 text-xs font-semibold ${
                    engineState.position.qty > 0
                      ? "bg-forest/10 text-forest"
                      : "bg-crimson/10 text-crimson"
                  }`}
                >
                  {engineState.position.qty > 0 ? "LONG" : "SHORT"}{" "}
                  {Math.abs(engineState.position.qty)} sh
                </span>
                <span className="tabular-nums text-slateInk">
                  Avg Entry:{" "}
                  <strong className="text-ink">
                    ${engineState.position.avgEntryPrice.toFixed(2)}
                  </strong>
                </span>
                <span
                  className={`font-mono tabular-nums font-medium ${
                    unrealized >= 0 ? "text-forest" : "text-crimson"
                  }`}
                >
                  {unrealized >= 0 ? "+" : ""}${unrealized.toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setEngineState((s) => closePositionMarket(s, currentBar))
                }
                className="rounded-lg border border-crimson/30 bg-paper px-3 py-1.5 text-xs font-medium text-crimson transition hover:bg-crimson/5"
              >
                Flatten Position
              </button>
            </div>
          )}
        </div>

        {/* Order Ticket */}
        <div className="lg:col-span-4">
          <form
            onSubmit={handleSubmitOrder}
            className="rounded-xl border border-hairline bg-paper p-5 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <h2 className="font-serif text-lg font-medium text-ink">
                Order Ticket
              </h2>
              <span className="text-xs text-mutedInk tabular-nums">
                2 bps slippage
              </span>
            </div>

            {/* Buy / Sell Toggle with Live Bid / Ask */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSide("BUY")}
                className={`rounded-lg py-2 px-2 text-sm font-medium transition ${
                  side === "BUY"
                    ? "bg-forest text-white"
                    : "border border-hairline bg-alabaster text-slateInk hover:text-ink"
                }`}
              >
                <div>Buy / Long</div>
                <div className={`font-mono text-[11px] tabular-nums ${side === "BUY" ? "text-white/85" : "text-mutedInk"}`}>
                  Ask ${(currentBar.close * 1.0002).toFixed(2)}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setSide("SELL")}
                className={`rounded-lg py-2 px-2 text-sm font-medium transition ${
                  side === "SELL"
                    ? "bg-crimson text-white"
                    : "border border-hairline bg-alabaster text-slateInk hover:text-ink"
                }`}
              >
                <div>Sell / Short</div>
                <div className={`font-mono text-[11px] tabular-nums ${side === "SELL" ? "text-white/85" : "text-mutedInk"}`}>
                  Bid ${(currentBar.close * 0.9998).toFixed(2)}
                </div>
              </button>
            </div>

            {/* Order Type */}
            <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-alabaster p-1">
              {(["MARKET", "LIMIT", "STOP"] as OrderType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setOrderType(t)}
                  className={`rounded-md py-1.5 text-xs font-medium transition ${
                    orderType === t
                      ? "bg-paper text-ink shadow-sm"
                      : "text-mutedInk hover:text-ink"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {orderType === "LIMIT" && (
              <div>
                <label className="block text-xs font-medium text-slateInk mb-1">
                  Limit Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={limitPriceInput}
                  onChange={(e) => setLimitPriceInput(e.target.value)}
                  placeholder={currentBar.close.toFixed(2)}
                  className="w-full rounded-lg border border-hairline bg-paper px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
                />
              </div>
            )}

            {orderType === "STOP" && (
              <div>
                <label className="block text-xs font-medium text-slateInk mb-1">
                  Stop Trigger Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={stopPriceInput}
                  onChange={(e) => setStopPriceInput(e.target.value)}
                  placeholder={currentBar.close.toFixed(2)}
                  className="w-full rounded-lg border border-hairline bg-paper px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
                />
              </div>
            )}

            {/* Quantity + Risk Sizing */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-slateInk">
                  Quantity (Shares)
                </label>
                <div className="flex items-center gap-1">
                  {[0.5, 1, 2].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => applyRiskSizer(r)}
                      title={`Size position for ${r}% account risk`}
                      className="rounded border border-hairline bg-alabaster px-1.5 py-0.5 text-[11px] text-slateInk hover:border-navy hover:text-ink"
                    >
                      {r}% Risk
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="number"
                min="1"
                step="1"
                value={qtyInput}
                onChange={(e) => setQtyInput(e.target.value)}
                className="w-full rounded-lg border border-hairline bg-paper px-3 py-2 font-mono text-sm tabular-nums focus:border-navy focus:outline-none"
              />
            </div>

            {/* Optional Bracket SL / TP */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slateInk mb-1">
                  Stop-Loss ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={stopLossInput}
                  onChange={(e) => setStopLossInput(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-lg border border-hairline bg-paper px-3 py-2 font-mono text-xs tabular-nums focus:border-navy focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slateInk mb-1">
                  Take-Profit ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={takeProfitInput}
                  onChange={(e) => setTakeProfitInput(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-lg border border-hairline bg-paper px-3 py-2 font-mono text-xs tabular-nums focus:border-navy focus:outline-none"
                />
              </div>
            </div>

            {/* Pre-Trade Risk Preview */}
            <div className="rounded-lg border border-hairline bg-alabaster px-3 py-2.5 text-[11px] space-y-1">
              <div className="flex justify-between text-slateInk">
                <span>Order Value ({previewConcPct.toFixed(1)}% of equity)</span>
                <span className="font-mono font-medium text-ink tabular-nums">
                  ${previewNotional.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                </span>
              </div>
              {previewRiskDollars !== null && previewRiskPct !== null ? (
                <div className="flex justify-between">
                  <span className="text-slateInk">Max Loss if Stop Hits</span>
                  <span
                    className={`font-mono font-medium tabular-nums ${
                      previewRiskPct <= 2 ? "text-forest" : "text-crimson"
                    }`}
                  >
                    -${previewRiskDollars.toFixed(0)} ({previewRiskPct.toFixed(2)}%)
                  </span>
                </div>
              ) : (
                <p className="text-brass">
                  Tip: Set a Stop-Loss to cap risk before submitting.
                </p>
              )}
            </div>

            {engineState.lastError && (
              <p className="rounded-lg border border-crimson/25 bg-crimson/5 px-3 py-2 text-xs text-crimson">
                {engineState.lastError}
              </p>
            )}

            <button
              type="submit"
              className={`w-full rounded-lg py-2.5 text-sm font-medium text-white transition ${
                side === "BUY"
                  ? "bg-forest hover:bg-forest/90"
                  : "bg-crimson hover:bg-crimson/90"
              }`}
            >
              Submit {side} {orderType}
            </button>

            <div className="flex items-start gap-2 pt-1 text-[11px] text-mutedInk">
              <ShieldCheck className="h-4 w-4 shrink-0 text-navy" />
              <span>
                Bracket Stop-Loss &amp; Take-Profit orders execute as OCO
                (One-Cancels-Other) on bar high/low checks.
              </span>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Ledger */}
      <div className="rounded-xl border border-hairline bg-paper">
        <div className="flex items-center gap-6 border-b border-hairline px-5">
          {(
            [
              { id: "orders", label: `Pending Orders (${pendingOrders.length})` },
              { id: "trades", label: `Closed Trades (${engineState.trades.length})` },
              { id: "metrics", label: "Quantitative Scorecard" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-3.5 text-sm transition ${
                activeTab === tab.id
                  ? "border-b-2 border-navy font-medium text-ink"
                  : "text-mutedInk hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-5 overflow-x-auto">
          {activeTab === "orders" && (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs uppercase tracking-wider text-mutedInk">
                  <th className="pb-2">Side</th>
                  <th className="pb-2">Type</th>
                  <th className="pb-2">Qty</th>
                  <th className="pb-2">Trigger / Limit</th>
                  <th className="pb-2">Created</th>
                  <th className="pb-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {pendingOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-xs text-mutedInk">
                      No pending orders.
                    </td>
                  </tr>
                ) : (
                  pendingOrders.map((o) => (
                    <tr key={o.id}>
                      <td className={`py-2.5 font-medium ${o.side === "BUY" ? "text-forest" : "text-crimson"}`}>
                        {o.side}
                      </td>
                      <td className="py-2.5 text-slateInk">
                        {o.type}
                        {o.isClosingBracket ? " (Bracket)" : ""}
                      </td>
                      <td className="py-2.5 font-mono tabular-nums">{o.qty}</td>
                      <td className="py-2.5 font-mono tabular-nums">
                        ${(o.limitPrice ?? o.stopPrice ?? 0).toFixed(2)}
                      </td>
                      <td className="py-2.5 text-xs text-mutedInk">{o.createdAt}</td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setEngineState((s) => cancelOrder(s, o.id))
                          }
                          className="inline-flex items-center gap-1 rounded border border-hairline px-2 py-1 text-xs text-slateInk hover:text-crimson"
                        >
                          <X className="h-3 w-3" /> Cancel
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}

          {activeTab === "trades" && (
            <div className="space-y-3">
              {engineState.trades.length > 0 && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={exportTradesCsv}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-alabaster px-3 py-1.5 text-xs font-medium text-ink hover:border-navy"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                </div>
              )}
              <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs uppercase tracking-wider text-mutedInk">
                  <th className="pb-2">Direction</th>
                  <th className="pb-2">Qty</th>
                  <th className="pb-2">Entry</th>
                  <th className="pb-2">Exit</th>
                  <th className="pb-2">Realized P&amp;L</th>
                  <th className="pb-2">Return</th>
                  <th className="pb-2">Coach Diagnosis</th>
                  <th className="pb-2">Closed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {engineState.trades.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-6 text-center text-xs text-mutedInk">
                      No closed trades yet. Open and close a position to audit your execution.
                    </td>
                  </tr>
                ) : (
                  engineState.trades.map((t) => {
                    const diag = diagnoseTrade(
                      t,
                      engineState.orders,
                      engineState.config.startingCash
                    );
                    return (
                      <tr key={t.id}>
                        <td className={`py-2.5 font-medium ${t.side === "BUY" ? "text-forest" : "text-crimson"}`}>
                          {t.side === "BUY" ? "LONG" : "SHORT"}
                        </td>
                        <td className="py-2.5 font-mono tabular-nums">{t.qty}</td>
                        <td className="py-2.5 font-mono tabular-nums">${t.entryPrice.toFixed(2)}</td>
                        <td className="py-2.5 font-mono tabular-nums">${t.exitPrice.toFixed(2)}</td>
                        <td
                          className={`py-2.5 font-mono tabular-nums font-medium ${
                            t.realizedPnl >= 0 ? "text-forest" : "text-crimson"
                          }`}
                        >
                          {t.realizedPnl >= 0 ? "+" : ""}${t.realizedPnl.toFixed(2)}
                        </td>
                        <td className="py-2.5 font-mono tabular-nums text-slateInk">
                          {t.returnPct >= 0 ? "+" : ""}{t.returnPct}%
                        </td>
                        <td className="py-2.5 text-xs">
                          <span
                            className={`inline-block rounded px-1.5 py-0.5 font-medium ${
                              diag.verdict === "GOOD"
                                ? "bg-forest/10 text-forest"
                                : diag.verdict === "MIXED"
                                ? "bg-brass/15 text-brass"
                                : "bg-crimson/10 text-crimson"
                            }`}
                          >
                            {diag.label}
                          </span>
                        </td>
                        <td className="py-2.5 text-xs text-mutedInk">{t.closedAt}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
            </div>
          )}

          {activeTab === "metrics" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                <MetricTile label="Closed Trades" value={String(metrics.totalTrades)} />
                <MetricTile label="Expectancy / Trade" value={`$${metrics.expectancy.toFixed(2)}`} />
                <MetricTile label="Average Win" value={`$${metrics.avgWin.toFixed(2)}`} tone="positive" />
                <MetricTile label="Average Loss" value={`$${metrics.avgLoss.toFixed(2)}`} tone="negative" />
                <MetricTile
                  label="Buy & Hold"
                  value={`${buyAndHoldReturnPct >= 0 ? "+" : ""}${buyAndHoldReturnPct}%`}
                  tone={buyAndHoldReturnPct >= 0 ? "positive" : "negative"}
                />
                <MetricTile
                  label="Alpha vs. B&H"
                  value={`${alphaVsBenchmark >= 0 ? "+" : ""}${alphaVsBenchmark}%`}
                  tone={alphaVsBenchmark >= 0 ? "positive" : "negative"}
                />
              </div>

              {/* Execution & Risk Audit */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-xl border border-hairline bg-alabaster p-5 lg:col-span-7 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                        Execution &amp; Risk Audit
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-ink">
                        {audit.headline}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-navy/20 bg-paper font-serif text-lg font-semibold text-navy">
                      {audit.grade}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slateInk">
                    {audit.findings.map((f, idx) => (
                      <li key={idx}>• {f}</li>
                    ))}
                  </ul>
                </div>

                {/* Equity Curve Sparkline */}
                <div className="rounded-xl border border-hairline bg-paper p-5 lg:col-span-5">
                  <p className="text-[11px] uppercase tracking-wider text-mutedInk mb-2">
                    Session Equity Curve
                  </p>
                  <EquitySparkline points={engineState.equityHistory.map((e) => e.equity)} />
                </div>
              </div>

              {/* Behavioral Finance Diagnostics */}
              <div className="rounded-xl border border-hairline bg-paper p-5 space-y-3">
                <p className="text-[11px] uppercase tracking-wider text-mutedInk">
                  Behavioral Finance Diagnostics (Odean / Kahneman)
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {behavioralBiases.map((b, i) => (
                    <div
                      key={i}
                      className={`rounded-lg border px-4 py-3 text-xs ${
                        b.severity === "warning"
                          ? "border-crimson/30 bg-crimson/5"
                          : "border-forest/25 bg-forest/5"
                      }`}
                    >
                      <p
                        className={`font-semibold ${
                          b.severity === "warning" ? "text-crimson" : "text-forest"
                        }`}
                      >
                        {b.bias}
                      </p>
                      <p className="mt-1 text-slateInk leading-relaxed">
                        {b.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <MasteryCertificate
                rankTitle={mastery.rankTitle}
                credits={mastery.credits}
                regimeName={mode === "live" ? `${activeSymbol} Live Market` : regime.name}
                profitFactor={metrics.profitFactor}
                maxDrawdownPct={metrics.maxDrawdownPct}
                alphaPct={alphaVsBenchmark}
                unlocked={mastery.certificateUnlocked}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricTile({
  label,
  value,
  tone = "neutral",
}: {
  label: string;
  value: string;
  tone?: "neutral" | "positive" | "negative";
}) {
  const color =
    tone === "positive"
      ? "text-forest"
      : tone === "negative"
      ? "text-crimson"
      : "text-ink";
  return (
    <div className="rounded-xl border border-hairline bg-paper px-4 py-3">
      <p className="text-[11px] uppercase tracking-wider text-mutedInk">
        {label}
      </p>
      <p className={`mt-1 font-mono text-base font-semibold tabular-nums ${color}`}>
        {value}
      </p>
    </div>
  );
}

function EquitySparkline({ points }: { points: number[] }) {
  if (points.length < 2) {
    return (
      <p className="py-6 text-center text-xs text-mutedInk">
        Step forward or play bars to plot your equity curve.
      </p>
    );
  }
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = Math.max(max - min, 1);
  const w = 320;
  const h = 84;
  const d = points
    .map((val, idx) => {
      const x = (idx / (points.length - 1)) * w;
      const y = h - 8 - ((val - min) / span) * (h - 16);
      return `${idx === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  const isUp = points[points.length - 1] >= points[0];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
      <path
        d={d}
        fill="none"
        stroke={isUp ? "#1B6B4A" : "#B3261E"}
        strokeWidth="2"
      />
    </svg>
  );
}
