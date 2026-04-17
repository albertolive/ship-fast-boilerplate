import { ImageResponse } from "next/og";
import { opportunity } from "@/lib/opportunity";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${opportunity.name} — ${opportunity.tagline}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: `linear-gradient(135deg, ${opportunity.accentColor}22 0%, #ffffff 60%)`,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            color: opportunity.accentColor,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {opportunity.name}
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.1,
            marginTop: 24,
            color: "#0a0a0a",
            maxWidth: 1000,
          }}
        >
          {opportunity.tagline}
        </div>
        <div style={{ fontSize: 28, marginTop: 40, color: "#525252" }}>
          Join the waitlist →
        </div>
      </div>
    ),
    { ...size },
  );
}
