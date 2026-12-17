import { ImageResponse } from "next/og";
import { getFinanceStory } from "@/data/stories";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const story = getFinanceStory(params.slug);
  const title = story?.title ?? "Financial Chronicles";
  const subtitle = story?.subtitle ?? "Rise, failure, turning points, and enduring lessons.";
  const era = story?.era ?? "FINANCIAL HISTORY";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF8F3",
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
              Finance Hero · Chronicles
            </span>
          </div>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E5E2DC",
              color: "#9A7B3E",
              fontSize: "15px",
              fontFamily: "monospace",
              fontWeight: 700,
            }}
          >
            {era}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div style={{ fontSize: "50px", lineHeight: 1.12, color: "#141413", fontWeight: 600 }}>
            {title}
          </div>
          <div style={{ fontSize: "23px", lineHeight: 1.4, color: "#4A4A46", fontFamily: "sans-serif" }}>
            {subtitle}
          </div>
        </div>

        <div style={{ fontSize: "18px", color: "#767670", fontFamily: "sans-serif" }}>
          Rise · Struggle · Turning Point · Applied Today
        </div>
      </div>
    ),
    size
  );
}
