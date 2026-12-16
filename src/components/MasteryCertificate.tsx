"use client";

import { useState } from "react";
import { Award, Download } from "lucide-react";

interface MasteryCertificateProps {
  rankTitle: string;
  credits: number;
  regimeName: string;
  profitFactor: number;
  maxDrawdownPct: number;
  alphaPct: number;
  unlocked: boolean;
}

export function MasteryCertificate({
  rankTitle,
  credits,
  regimeName,
  profitFactor,
  maxDrawdownPct,
  alphaPct,
  unlocked,
}: MasteryCertificateProps) {
  const [traderName, setTraderName] = useState("Aspiring Operator");
  const today = new Date().toISOString().slice(0, 10);

  const handleDownloadSvg = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="820" viewBox="0 0 1200 820">
  <rect width="1200" height="820" fill="#FAF8F5"/>
  <rect x="32" y="32" width="1136" height="756" fill="#FFFFFF" stroke="#0F2537" stroke-width="3"/>
  <rect x="46" y="46" width="1108" height="728" fill="none" stroke="#9A7B3E" stroke-width="1.2"/>
  <text x="600" y="120" text-anchor="middle" font-family="Georgia, serif" font-size="18" letter-spacing="4" fill="#9A7B3E">FINANCE HERO · TRADING PRACTICE LAB</text>
  <text x="600" y="185" text-anchor="middle" font-family="Georgia, serif" font-size="44" fill="#141413">Certificate of Simulated Mastery</text>
  <text x="600" y="255" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#4A4A46">This recognizes that</text>
  <text x="600" y="325" text-anchor="middle" font-family="Georgia, serif" font-size="42" font-style="italic" fill="#0F2537">${traderName.replace(/[<>&"]/g, "")}</text>
  <line x1="320" y1="345" x2="880" y2="345" stroke="#E5E2DC" stroke-width="1.5"/>
  <text x="600" y="395" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#4A4A46">has achieved ${rankTitle} (${credits} Credits) in the ${regimeName} regime.</text>
  <rect x="200" y="455" width="800" height="120" rx="8" fill="#FAF8F5" stroke="#E5E2DC"/>
  <text x="340" y="505" text-anchor="middle" font-family="monospace" font-size="24" font-weight="bold" fill="#1B6B4A">${profitFactor}</text>
  <text x="340" y="535" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#767670">PROFIT FACTOR</text>
  <text x="600" y="505" text-anchor="middle" font-family="monospace" font-size="24" font-weight="bold" fill="#0F2537">-${maxDrawdownPct.toFixed(2)}%</text>
  <text x="600" y="535" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#767670">MAX DRAWDOWN</text>
  <text x="860" y="505" text-anchor="middle" font-family="monospace" font-size="24" font-weight="bold" fill="#1B6B4A">${alphaPct >= 0 ? "+" : ""}${alphaPct}%</text>
  <text x="860" y="535" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#767670">ALPHA VS. BUY &amp; HOLD</text>
  <text x="600" y="675" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#767670">Issued ${today} · Verified Deterministic Simulation · Educational Recognition Only</text>
</svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `finance-hero-certificate-${today}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!unlocked) {
    return (
      <div className="rounded-xl border border-dashed border-hairline bg-alabaster p-5 flex items-center gap-4">
        <Award className="h-8 w-8 shrink-0 text-brass/60" />
        <div>
          <p className="text-sm font-medium text-ink">
            Certificate of Simulated Mastery (Locked)
          </p>
          <p className="text-xs text-slateInk mt-0.5">
            Complete all 4 Zero-to-Hero milestones (beat Buy &amp; Hold over 5+ trades with Max Drawdown ≤ 10%) to unlock your downloadable certificate.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-brass bg-alabaster p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Award className="h-7 w-7 text-brass" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-brass">
              Mastery Unlocked
            </p>
            <h3 className="font-serif text-xl font-medium text-ink">
              Certificate of Simulated Trading Mastery
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDownloadSvg}
          className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-medium text-white hover:bg-navy/90"
        >
          <Download className="h-3.5 w-3.5" />
          Download Certificate
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="text-xs font-medium text-slateInk">
          Name on Certificate:
        </label>
        <input
          type="text"
          value={traderName}
          onChange={(e) => setTraderName(e.target.value)}
          className="rounded-lg border border-hairline bg-paper px-3 py-1.5 text-sm text-ink focus:border-navy focus:outline-none"
        />
      </div>
    </div>
  );
}
