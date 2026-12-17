"use client";

import { useEffect, useMemo } from "react";
import { Award, Sparkles } from "lucide-react";

export interface CelebrationEvent {
  id: number;
  title: string;
  subtitle: string;
}

interface CelebrationPetalsProps {
  event: CelebrationEvent | null;
  onDone: () => void;
}

const PETAL_COLORS = [
  "#9A7B3E", // Burnished Brass
  "#1B6B4A", // Forest Emerald
  "#D4B475", // Champagne Gold
  "#0F2537", // Deep Navy
  "#E7DFCF", // Warm Ivory
];

export function CelebrationPetals({ event, onDone }: CelebrationPetalsProps) {
  const petals = useMemo(() => {
    if (!event) return [];
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: ((i * 37) % 94) + 3, // 3%..97%
      delay: (i % 7) * 0.09,
      duration: 2.2 + (i % 5) * 0.28,
      size: 8 + (i % 4) * 3,
      rotate: (i * 47) % 360,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    }));
  }, [event]);

  useEffect(() => {
    if (!event) return;
    const t = setTimeout(onDone, 3400);
    return () => clearTimeout(t);
  }, [event, onDone]);

  if (!event) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {/* Floating Botanical & Gold Petals */}
      {petals.map((p) => (
        <span
          key={`${event.id}-${p.id}`}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.45}px`,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotate}deg)`,
          }}
          className="fh-petal absolute -top-6 rounded-full opacity-90 shadow-sm"
        />
      ))}

      {/* Quiet Wealth Celebration Toast */}
      <div className="absolute left-4 right-4 top-20 ml-auto max-w-sm rounded-xl border border-brass/50 bg-paper/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:left-auto sm:right-5">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-brass">
            <Award className="h-5 w-5" />
          </span>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brass">
              <Sparkles className="h-3.5 w-3.5" />
              {event.title}
            </div>
            <p className="mt-0.5 text-sm font-medium text-ink">
              {event.subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
