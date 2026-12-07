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
        background: "#f8faf9",
        color: "#182b32",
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
        <span style={{ color: "#176b60" }}>
          FULL-STACK ENGINEER · FOUNDER, TENCIO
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
        <span>Full-stack software</span>
        <span style={{ color: "#176b60" }}>for real businesses.</span>
      </div>
      <div style={{ display: "flex", fontSize: 20, color: "#59676a" }}>
        BUSINESS APPLICATIONS / HARDWARE & AI INTEGRATIONS / WEB, DESKTOP &
        MOBILE
      </div>
    </div>,
    size,
  );
}
