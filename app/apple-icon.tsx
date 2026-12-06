import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** "M" monogram for home-screen icons. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#14213D" }}>
        <svg width="132" height="132" viewBox="0 0 32 32">
          <path d="M8.5 22.5V10h2.2l5.3 7.4 5.3-7.4h2.2v12.5h-2.6v-7.9L16 21.3l-4.9-6.7v7.9z" fill="#FBFAF7" />
          <rect x="8.5" y="24.5" width="15" height="1.6" fill="#C2542D" />
        </svg>
      </div>
    ),
    size,
  );
}
