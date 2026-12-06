import { ImageResponse } from "next/og";
import { institute, locationLabel } from "./institute";

/** Shared size for every Open Graph and Twitter image. */
export const OG_SIZE = { width: 1200, height: 630 };

/**
 * The one Open Graph card design: paper background, monogram and name at the top,
 * a large serif line, a terracotta rule and a small line of context.
 */
export function ogCard({ heading, detail }: { heading: string; detail: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FBFAF7", padding: "72px 80px", color: "#14213D", fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="6" fill="#14213D" />
            <path d="M8.5 22.5V10h2.2l5.3 7.4 5.3-7.4h2.2v12.5h-2.6v-7.9L16 21.3l-4.9-6.7v7.9z" fill="#FBFAF7" />
            <rect x="8.5" y="24.5" width="15" height="1.6" fill="#C2542D" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40 }}>{institute.name}</div>
            <div style={{ fontSize: 26, color: "#5F6573", fontFamily: "sans-serif" }}>{`${institute.tagline}, ${locationLabel()}`}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 66, lineHeight: 1.1, maxWidth: 1000 }}>{heading}</div>
          <div style={{ display: "flex", marginTop: 32, height: 4, width: 120, background: "#C2542D" }} />
          <div style={{ marginTop: 24, fontSize: 30, color: "#3D475C", fontFamily: "sans-serif" }}>{detail}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
