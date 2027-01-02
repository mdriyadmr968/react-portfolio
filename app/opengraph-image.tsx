import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#F9F8F4",
          color: "#1C1C1A",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
          border: "1px solid rgba(28,28,26,0.12)",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(28,28,26,0.14)",
            paddingBottom: "24px",
            fontSize: "20px",
            fontFamily: "monospace",
            color: "#6B6860",
          }}
        >
          <span style={{ color: "#1C1C1A", fontWeight: 700, letterSpacing: "0.1em" }}>
            {siteConfig.shortName.toUpperCase()}
          </span>
          <span style={{ color: "#2B4C7E" }}>{siteConfig.role}</span>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "60px",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#1C1C1A",
            }}
          >
            <span>Calm, durable software for</span>
            <span style={{ color: "#2B4C7E", fontStyle: "italic" }}>
              multi-tenant enterprise
            </span>
            <span>&amp; intelligent systems.</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              fontFamily: "sans-serif",
              color: "#4E4C47",
              maxWidth: "920px",
            }}
          >
            React · Next.js · TypeScript · Node.js · PostgreSQL · Prisma · Applied AI
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(28,28,26,0.14)",
            paddingTop: "24px",
            fontSize: "19px",
            fontFamily: "monospace",
            color: "#6B6860",
          }}
        >
          <span>Oikik ERP · Prayogik LMS · LearnStratum · Shalik</span>
          <span style={{ color: "#2B4C7E" }}>{siteConfig.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
