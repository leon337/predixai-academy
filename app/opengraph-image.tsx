import { ImageResponse } from "next/og";

export const alt = "PredixAI Academy — Aprenda tecnologia de forma clara e aplicável";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #07111f 0%, #0b2a4a 60%, #0e4d64 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 6, color: "#7dd3fc", marginBottom: 28 }}>
          PREDIXAI BR
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.05, marginBottom: 28 }}>
          PredixAI Academy
        </div>
        <div style={{ fontSize: 40, lineHeight: 1.3, color: "#dbeafe", maxWidth: 920 }}>
          Aprenda tecnologia de forma clara, visual e aplicável.
        </div>
      </div>
    ),
    size,
  );
}
