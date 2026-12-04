import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "SI Realtors Ghana — Bringing Dreams to Life";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/images/si-logo-270.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "68px 82px", background: "#1A1A1A", color: "#FAF6EF", fontFamily: "Georgia, serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}><img src={src} width="88" height="88"/><span style={{ color: "#E8AB3E", fontSize: 19, letterSpacing: 7, fontFamily: "Arial, sans-serif" }}>SI REALTORS GHANA</span></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}><div style={{ color: "#E8AB3E", fontSize: 16, letterSpacing: 6, fontFamily: "Arial, sans-serif" }}>BRINGING DREAMS TO LIFE</div><div style={{ fontSize: 70, lineHeight: 1.04, maxWidth: 920 }}>A considered approach to property in Ghana.</div></div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #75654c", paddingTop: 22, color: "#cfc5b4", fontSize: 18, fontFamily: "Arial, sans-serif" }}><span>ACCRA · TEMA · ABURI</span><span>TRUST · DILIGENCE · TRANSPARENCY</span></div>
    </div>, size
  );
}
