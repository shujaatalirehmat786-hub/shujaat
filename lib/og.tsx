import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Altitude-style OG card: sky gradient, altitude readout, crop marks, page title. */
export function ogImage({
  title,
  eyebrow,
  altitude = "100,000",
  sky = ["#020205", "#0B1240"],
}: {
  title: string;
  eyebrow: string;
  altitude?: string;
  sky?: [string, string];
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: `linear-gradient(180deg, ${sky[0]}, ${sky[1]})`,
        color: "#F2EFE8",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 36,
          top: 36,
          width: 28,
          height: 28,
          borderLeft: "2px solid #F2EFE8",
          borderTop: "2px solid #F2EFE8",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 36,
          bottom: 36,
          width: 28,
          height: 28,
          borderRight: "2px solid #F2EFE8",
          borderBottom: "2px solid #F2EFE8",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: -560,
          height: 760,
          borderRadius: "50%",
          background: "#02040c",
          boxShadow: "0 -6px 40px 6px rgba(110,231,249,0.55)",
          display: "flex",
        }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 5, color: "#B9B4AA" }}>
        <span>{eyebrow.toUpperCase()}</span>
        <span style={{ color: "#FF5A1F" }}>ALT {altitude} M</span>
      </div>
      <div style={{ display: "flex", fontSize: title.length > 40 ? 72 : 96, fontWeight: 800, letterSpacing: -3, lineHeight: 1, maxWidth: 1000 }}>{title}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24, letterSpacing: 3 }}>
        <span>SHUJAAT ALI REHMAT</span>
        <span style={{ display: "flex", alignItems: "center", gap: 12, color: "#C6F36B" }}>● AVAILABLE FOR MISSIONS</span>
      </div>
    </div>,
    ogSize,
  );
}
