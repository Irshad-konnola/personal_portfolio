import { ImageResponse } from "next/og";
export const alt = "Irshad Konnola — Software Engineer & Founder, Tencio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#f5f8f0",
        color: "#17251d",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 70,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
        }}
      >
        <span>Irshad Konnola</span>
        <span style={{ color: "#1947dc" }}>
          SOFTWARE ENGINEER · FOUNDER, TENCIO
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 90,
          letterSpacing: -5,
          lineHeight: 1.05,
        }}
      >
        <span>Engineering</span>
        <span
          style={{ color: "#1947dc", background: "#d0f477", padding: "0 14px" }}
        >
          for real life.
        </span>
      </div>
      <div style={{ display: "flex", fontSize: 20, color: "#536250" }}>
        BUSINESS APPLICATIONS / HARDWARE INTEGRATIONS / WEB, DESKTOP & MOBILE
      </div>
    </div>,
    size,
  );
}
