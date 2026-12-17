"use client";

import { useEffect, useRef } from "react";
import {
  ColorType,
  createChart,
  IChartApi,
  IPriceLine,
  ISeriesApi,
  SeriesMarker,
  Time,
} from "lightweight-charts";
import { Bar, Order, Position } from "@/engine/types";
import { computeBollingerBands, computeEMA, computeSMA } from "@/engine/indicators";

interface CandlestickChartProps {
  bars: Bar[];
  position: Position | null;
  orders: Order[];
  showSma20: boolean;
  showEma50: boolean;
  showBollinger: boolean;
}

export function CandlestickChart({
  bars,
  position,
  orders,
  showSma20,
  showEma50,
  showBollinger,
}: CandlestickChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  const smaSeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const emaSeriesRef = useRef<ISeriesApi<"Line"> | null>(null);
  const bbUpperRef = useRef<ISeriesApi<"Line"> | null>(null);
  const bbLowerRef = useRef<ISeriesApi<"Line"> | null>(null);
  const priceLinesRef = useRef<IPriceLine[]>([]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const chart = createChart(el, {
      layout: {
        background: { type: ColorType.Solid, color: "#FFFFFF" },
        textColor: "#4A4A46",
        fontFamily: "Inter, system-ui, sans-serif",
      },
      grid: {
        vertLines: { color: "#F2EFE9" },
        horzLines: { color: "#F2EFE9" },
      },
      rightPriceScale: {
        borderColor: "#E5E2DC",
      },
      timeScale: {
        borderColor: "#E5E2DC",
        timeVisible: true,
        rightOffset: 6,
      },
      crosshair: {
        vertLine: { color: "#9A7B3E", width: 1, style: 2 },
        horzLine: { color: "#9A7B3E", width: 1, style: 2 },
      },
      width: el.clientWidth,
      height: window.innerWidth < 640 ? 320 : 440,
      handleScroll: { pressedMouseMove: true, horzTouchDrag: true, vertTouchDrag: false },
    });

    const candleSeries = chart.addCandlestickSeries({
      upColor: "#1B6B4A",
      downColor: "#B3261E",
      borderVisible: false,
      wickUpColor: "#1B6B4A",
      wickDownColor: "#B3261E",
    });

    const volumeSeries = chart.addHistogramSeries({
      priceFormat: { type: "volume" },
      priceScaleId: "",
    });
    volumeSeries.priceScale().applyOptions({
      scaleMargins: { top: 0.82, bottom: 0 },
    });

    const smaSeries = chart.addLineSeries({
      color: "#0F2537",
      lineWidth: 1,
      priceLineVisible: false,
      lastValueVisible: false,
    });

    const emaSeries = chart.addLineSeries({
      color: "#9A7B3E",
      lineWidth: 1,
      priceLineVisible: false,
      lastValueVisible: false,
    });

    const bbUpper = chart.addLineSeries({
      color: "#94A3B8",
      lineWidth: 1,
      lineStyle: 2,
      priceLineVisible: false,
      lastValueVisible: false,
    });

    const bbLower = chart.addLineSeries({
      color: "#94A3B8",
      lineWidth: 1,
      lineStyle: 2,
      priceLineVisible: false,
      lastValueVisible: false,
    });

    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;
    volumeSeriesRef.current = volumeSeries;
    smaSeriesRef.current = smaSeries;
    emaSeriesRef.current = emaSeries;
    bbUpperRef.current = bbUpper;
    bbLowerRef.current = bbLower;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          chart.applyOptions({
            width: entry.contentRect.width,
            height: window.innerWidth < 640 ? 320 : 440,
          });
        }
      }
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      chart.remove();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    const candleSeries = candleSeriesRef.current;
    const volumeSeries = volumeSeriesRef.current;
    const smaSeries = smaSeriesRef.current;
    const emaSeries = emaSeriesRef.current;
    const bbUpper = bbUpperRef.current;
    const bbLower = bbLowerRef.current;
    if (!candleSeries || !volumeSeries || !smaSeries || !emaSeries || !bbUpper || !bbLower) return;

    candleSeries.setData(
      bars.map((b) => ({
        time: b.time as Time,
        open: b.open,
        high: b.high,
        low: b.low,
        close: b.close,
      }))
    );

    volumeSeries.setData(
      bars.map((b) => ({
        time: b.time as Time,
        value: b.volume,
        color:
          b.close >= b.open
            ? "rgba(27, 107, 74, 0.18)"
            : "rgba(179, 38, 30, 0.18)",
      }))
    );

    smaSeries.setData(
      showSma20
        ? computeSMA(bars, 20).map((p) => ({
            time: p.time as Time,
            value: p.value,
          }))
        : []
    );

    emaSeries.setData(
      showEma50
        ? computeEMA(bars, 50).map((p) => ({
            time: p.time as Time,
            value: p.value,
          }))
        : []
    );

    if (showBollinger) {
      const bb = computeBollingerBands(bars, 20, 2);
      bbUpper.setData(bb.upper.map((p) => ({ time: p.time as Time, value: p.value })));
      bbLower.setData(bb.lower.map((p) => ({ time: p.time as Time, value: p.value })));
    } else {
      bbUpper.setData([]);
      bbLower.setData([]);
    }

    // Plot filled order markers
    const visibleTimes = new Set(bars.map((b) => String(b.time)));
    const parseChartTime = (t: string): Time =>
      (/^\d+$/.test(t) ? Number(t) : t) as Time;

    const markers: SeriesMarker<Time>[] = orders
      .filter((o) => o.status === "FILLED" && o.filledAt && visibleTimes.has(o.filledAt))
      .map((o): SeriesMarker<Time> => ({
        time: parseChartTime(o.filledAt as string),
        position: o.side === "BUY" ? "belowBar" : "aboveBar",
        color: o.side === "BUY" ? "#1B6B4A" : "#B3261E",
        shape: o.side === "BUY" ? "arrowUp" : "arrowDown",
        text: `${o.side} ${o.qty}`,
      }))
      .sort((a, b) => {
        if (typeof a.time === "number" && typeof b.time === "number") {
          return a.time - b.time;
        }
        return String(a.time).localeCompare(String(b.time));
      });

    candleSeries.setMarkers(markers);

    // Clear prior price lines
    for (const line of priceLinesRef.current) {
      candleSeries.removePriceLine(line);
    }
    priceLinesRef.current = [];

    if (position) {
      priceLinesRef.current.push(
        candleSeries.createPriceLine({
          price: position.avgEntryPrice,
          color: "#0F2537",
          lineWidth: 1,
          lineStyle: 0,
          axisLabelVisible: true,
          title: `ENTRY ${position.qty > 0 ? "LONG" : "SHORT"}`,
        })
      );
    }

    for (const o of orders) {
      if (o.status !== "PENDING") continue;
      const price = o.limitPrice ?? o.stopPrice;
      if (!price) continue;
      priceLinesRef.current.push(
        candleSeries.createPriceLine({
          price,
          color: o.type === "STOP" ? "#B3261E" : "#1B6B4A",
          lineWidth: 1,
          lineStyle: 2,
          axisLabelVisible: true,
          title: `${o.side} ${o.type}`,
        })
      );
    }
  }, [bars, position, orders, showSma20, showEma50, showBollinger]);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden rounded-lg border border-hairline bg-paper"
    />
  );
}
