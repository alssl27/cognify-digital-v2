import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Cognify Digital — Technology that works the way your business works";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#100E16", color: "#FAF9FC", padding: "78px", fontFamily: "sans-serif" }}>
      <div style={{ position: "absolute", width: 560, height: 560, borderRadius: 999, right: -80, top: -180, background: "radial-gradient(circle, rgba(167,123,255,.75), rgba(113,56,232,.18) 50%, transparent 72%)" }} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.14, backgroundImage: "linear-gradient(rgba(200,178,255,.4) 1px, transparent 1px),linear-gradient(90deg,rgba(200,178,255,.4) 1px,transparent 1px)", backgroundSize: "54px 54px" }} />
      <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", maxWidth: 900 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, letterSpacing: 5, textTransform: "uppercase" }}><span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 52, height: 52, borderRadius: 15, background: "#7138E8", fontWeight: 800 }}>C</span> Cognify Digital</div>
        <div style={{ display: "flex", flexDirection: "column" }}><div style={{ display: "flex", flexDirection: "column", fontSize: 70, lineHeight: 1.02, fontWeight: 650, letterSpacing: -3 }}>Your vision. Our technology.<span style={{ color: "#C8B2FF" }}>Limitless possibilities.</span></div><div style={{ marginTop: 30, fontSize: 25, color: "rgba(250,249,252,.68)" }}>Websites · Bespoke software · CRM · Automation</div></div>
      </div>
    </div>,
    size,
  );
}
