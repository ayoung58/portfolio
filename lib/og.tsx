import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const ogSize = { width: 1200, height: 630 };

/** Shared 1200x630 social card (used by opengraph-image and twitter-image). */
export function renderOg() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0b0d10",
          color: "#ecebe6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", height: 6, width: 120, background: "linear-gradient(90deg,#60a5fa,#2dd4bf)", borderRadius: 3 }} />
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 36, letterSpacing: -2 }}>{site.name}</div>
        <div style={{ fontSize: 38, marginTop: 24, color: "#a3abb3", lineHeight: 1.3, maxWidth: 900 }}>
          {`${site.taglineLead} ${site.taglineHighlight}`}
        </div>
      </div>
    ),
    ogSize,
  );
}
