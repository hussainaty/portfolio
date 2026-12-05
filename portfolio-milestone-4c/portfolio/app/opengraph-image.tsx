import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Hussein Abdelaty — AI & Software Engineer";

/** Link-preview card in the brand: black, logo mark, one orange line. */
export default async function OpengraphImage() {
  const mark = await readFile(join(process.cwd(), "public/brand/logo-mark-cream.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "70px 80px",
          background: "#0a0a0a",
          color: "#f5f0e8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 620 }}>
          <div style={{ display: "flex", width: 90, height: 6, background: "#e1682e", marginBottom: 34 }} />
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            I build AI systems and the software around them.
          </div>
          <div style={{ display: "flex", fontSize: 28, marginTop: 30, color: "rgba(245,240,232,0.6)" }}>
            Hussein Abdelaty · AI &amp; Software Engineer
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markSrc} width={360} height={248} alt="" />
      </div>
    ),
    { ...size }
  );
}
