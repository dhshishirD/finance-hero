import { ImageResponse } from "next/og";
import { ENTRY_LEVEL_MAP, getCompendiumEntry } from "@/data/compendium";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LEVEL_STYLES: Record<1 | 2 | 3 | 4, { bg: string; accent: string; tag: string }> = {
  1: { bg: "#F8FAF9", accent: "#1B6B4A", tag: "LEVEL 01 · FOUNDATION" },
  2: { bg: "#FAF8F3", accent: "#9A7B3E", tag: "LEVEL 02 · US SYSTEM" },
  3: { bg: "#F7F9FB", accent: "#0F2537", tag: "LEVEL 03 · WEALTH & INVESTING" },
  4: { bg: "#FBF8F8", accent: "#B3261E", tag: "LEVEL 04 · TRADING MASTERY" },
};

export default async function Image({ params }: { params: { slug: string } }) {
  const entry = getCompendiumEntry(params.slug);
  const level = ENTRY_LEVEL_MAP[params.slug] ?? 3;
  const style = LEVEL_STYLES[level];

  const title = entry?.title ?? "Finance Hero Academy";
  const subtitle =
    entry?.subtitle ?? "Classical financial principles, worked math, and risk-free practice.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: style.bg,
          padding: "56px 64px",
          border: "1px solid #E5E2DC",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Top Bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "8px",
                backgroundColor: "#0F2537",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              FH
            </div>
            <span style={{ fontSize: "24px", color: "#141413", fontWeight: 600 }}>
              Finance Hero
            </span>
          </div>

          <div
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E5E2DC",
              color: style.accent,
              fontSize: "16px",
              fontFamily: "monospace",
              fontWeight: 700,
            }}
          >
            {style.tag}
          </div>
        </div>

        {/* Center Title & Subtitle */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "52px",
              lineHeight: 1.12,
              color: "#141413",
              fontWeight: 600,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#4A4A46",
              fontFamily: "sans-serif",
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Bottom Accent Bars & Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: "18px", color: "#767670", fontFamily: "sans-serif" }}>
            Visual Model · Worked Dollar Math · Free Practice Lab
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", gap: "10px" }}>
            <div style={{ width: "20px", height: "28px", backgroundColor: "#9A7B3E", borderRadius: "4px" }} />
            <div style={{ width: "20px", height: "46px", backgroundColor: "#0F2537", borderRadius: "4px" }} />
            <div style={{ width: "20px", height: "68px", backgroundColor: "#1B6B4A", borderRadius: "4px" }} />
          </div>
        </div>
      </div>
    ),
    size
  );
}
