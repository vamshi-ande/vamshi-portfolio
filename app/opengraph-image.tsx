import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}. From pixels to products.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The renderer can't read WebP, so the portrait is kept once more as a flattened JPEG. Read at build time.
const man = readFileSync(join(process.cwd(), "assets/portrait-og.jpg"), "base64");

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#110c13", color: "#efe9f1", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={`data:image/jpeg;base64,${man}`} width={476} height={540} style={{ position: "absolute", right: 0, bottom: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: 64, top: 56, fontSize: 138, lineHeight: 0.95, letterSpacing: -7, fontWeight: 700 }}>
          <span style={{ color: "#c3b2e2" }}>From pixels</span>
          <span>to products.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: 68, bottom: 56, fontSize: 32, lineHeight: 1.35 }}>
          <span>{site.name}</span>
          <span style={{ color: "#b3a6b8" }}>{site.role}, Hyderabad</span>
        </div>
      </div>
    ),
    size,
  );
}
