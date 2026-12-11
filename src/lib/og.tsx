import { ImageResponse } from "next/og";
import { person, patent } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

export function ogImage({ kicker, title }: { kicker: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fbfaf7",
          color: "#111214",
          padding: "72px 80px",
          borderTop: "14px solid #1f3fae",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#55585f", textTransform: "uppercase" }}>
          {kicker}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 70 ? 56 : 66, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#55585f" }}>
          <span style={{ color: "#111214", fontWeight: 700 }}>{person.name}</span>
          <span>{patent.short} · michaelcgood.com</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
