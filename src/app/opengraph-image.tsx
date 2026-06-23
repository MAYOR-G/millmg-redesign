import { ImageResponse } from "next/og";

export const alt = "Millennium Manufacturing Group — Metal Presswork, Machining and Assembly";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0F0F11", color: "#FCFCFA", fontFamily: "sans-serif" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", opacity: .22, backgroundImage: "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
      <div style={{ width: 18, height: "100%", background: "#A3162E" }} />
      <div style={{ padding: "70px 80px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: "#A3162E", fontWeight: 800 }}>Millennium Manufacturing Group</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: .9, maxWidth: 960, textTransform: "uppercase", fontWeight: 900 }}>Metal presswork, machining & assembly</div>
          <div style={{ marginTop: 35, fontSize: 28, color: "#C8C8C8" }}>Single-source manufacturing from the West Midlands</div>
        </div>
        <div style={{ fontSize: 22, color: "#AFAFAF" }}>20M+ parts yearly · 70+ presses · 2 facilities</div>
      </div>
    </div>,
    size,
  );
}
