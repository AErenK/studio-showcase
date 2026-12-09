import { ImageResponse } from "next/og";
import { getAppBySlug } from "@/data/apps";
import { siteConfig } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function AppOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  const title = app?.name ?? siteConfig.name;
  const subtitle = app?.tagline ?? siteConfig.localized.tr.tagline;
  const category = app?.category ?? "Mobil Uygulama";
  const accent = app?.accentColor ?? "#34C759";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050507",
          padding: "72px",
          color: "#f5f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 24,
            color: "#a1a1a6",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: accent,
            }}
          />
          <div style={{ display: "flex" }}>
            {`${siteConfig.shortName} · ${category}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 80,
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: "#a1a1a6",
              maxWidth: 920,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#6e6e73" }}>
          {app?.platforms.join(" · ") ?? "iOS · Android"}
        </div>
      </div>
    ),
    { ...size }
  );
}
