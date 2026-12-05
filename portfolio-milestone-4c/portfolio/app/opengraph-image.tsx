import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Hussein Abdelaty — AI & Software Engineer";

/** Link-preview card in the site's own style: paper, ink, one orange line. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "#f8f3ed",
          color: "#111111",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "rgba(17,17,17,0.6)" }}>
          <span>AI &amp; Software Engineer</span>
          <span>Cairo, Egypt</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 120, height: 6, background: "#e1682e", marginBottom: 28 }} />
          <div style={{ display: "flex", fontSize: 184, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 0.9 }}>
            HUSSEIN
          </div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 22, color: "rgba(17,17,17,0.7)" }}>
            Agent workflows · RAG systems · Bilingual production platforms
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
