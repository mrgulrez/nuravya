import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Nuravya: someone to talk to, something that remembers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, color: "white", background: "#0F1D47" }}>
        <div style={{ fontSize: 40, color: "#FFB347" }}>Nuravya</div>
        <div style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: -4, maxWidth: 900, marginBottom: 90 }}>Someone to talk to. Something that remembers.</div>
      </div>
    ),
    size,
  );
}
