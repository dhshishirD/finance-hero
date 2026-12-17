import { ImageResponse } from "next/og";
import { getToolGuide } from "@/data/toolGuides";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const guide = getToolGuide(params.slug);
  const title = guide?.headline ?? "Finance Hero Calculator";
  const subtitle = guide?.intro ?? "Interactive financial modeling with real-world US math.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF8F5",
          padding: "56px 64px",
          fontFamily: "Georgia, serif",
        }}
      >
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
              color: "#1B6B4A",
              fontSize: "16px",
              fontFamily: "monospace",
              fontWeight: 700,
            }}
          >
            INTERACTIVE CALCULATOR
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div style={{ fontSize: "52px", lineHeight: 1.12, color: "#141413", fontWeight: 600 }}>
            {title}
          </div>
          <div style={{ fontSize: "24px", lineHeight: 1.4, color: "#4A4A46", fontFamily: "sans-serif" }}>
            {subtitle}
          </div>
        </div>

        <div style={{ fontSize: "18px", color: "#767670", fontFamily: "sans-serif" }}>
          Inflation-Adjusted · Instant Results · Zero Sign-Up
        </div>
      </div>
    ),
    size
  );
}
