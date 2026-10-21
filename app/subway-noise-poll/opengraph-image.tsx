import { ImageResponse } from "next/og";
import { BACKDROP, KV } from "@/lib/kvallsljus";
import { OG_DISPLAY, OG_FONTS, OG_SANS } from "@/lib/og-font";

export const alt =
  "Poll: what noise level should the Swedish subway be? Knäpptyst — dead silent — wins with 61%";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background: BACKDROP,
          color: KV.ink,
          fontFamily: OG_SANS,
        }}
      >
        <div
          style={{
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: KV.glow,
          }}
        >
          Sweden has voted
        </div>
        <div
          style={{
            marginTop: 30,
            display: "flex",
            flexDirection: "column",
            fontSize: 76,
            fontWeight: 700,
            fontFamily: OG_DISPLAY,
            lineHeight: 1.08,
          }}
        >
          <div>How loud should the</div>
          <div>subway be?</div>
        </div>
        <div
          style={{
            marginTop: 34,
            display: "flex",
            alignItems: "baseline",
            gap: 24,
          }}
        >
          <div style={{ fontSize: 92, fontWeight: 700, fontFamily: OG_DISPLAY, color: KV.glow }}>
            61%
          </div>
          <div style={{ fontSize: 46, fontWeight: 700 }}>
            knäpptyst — dead silent
          </div>
        </div>
        <div
          style={{
            marginTop: 48,
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              background: KV.action,
              color: KV.inkDark,
              borderRadius: 16,
              padding: "16px 36px",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            Swescroll
          </div>
          <div style={{ fontSize: 28, color: KV.muted }}>
            swescroll.com · a joke poll, affectionately
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: OG_FONTS },
  );
}
