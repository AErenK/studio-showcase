import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#000000",
          padding: "72px",
          color: "#f5f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 600,
            color: "#86868b",
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            {siteConfig.localized.tr.tagline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#a1a1a6",
              maxWidth: 880,
            }}
          >
            {siteConfig.localized.tr.description}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 20, color: "#6e6e73" }}>
          {`iOS · Android · ${siteConfig.localized.tr.location}`}
        </div>
      </div>
    ),
    { ...size }
  );
}
