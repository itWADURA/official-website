import { ImageResponse } from "next/og";

export const alt = "itWADURA | Websites & software that bring you more customers.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #ffffff 0%, #f0f8fc 55%, #cdeafb 100%)",
          color: "#193b63",
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 6, color: "#2b7bb9", display: "flex" }}>
          ITWADURA
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, marginTop: 28, display: "flex" }}>
          Websites & software that bring you more customers.
        </div>
        <div style={{ fontSize: 32, color: "#4b5563", marginTop: 32, display: "flex" }}>
          Get a free quote today
        </div>
      </div>
    ),
    size
  );
}
