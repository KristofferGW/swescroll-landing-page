import { ImageResponse } from "next/og";
import { BACKDROP, KV } from "@/lib/kvallsljus";
import { OG_DISPLAY, OG_FONTS, OG_SANS } from "@/lib/og-font";

export const alt =
  "Swedish Language Statistics 2026 — verified figures from primary sources";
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
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: KV.glow,
          }}
        >
          Updated for 2026
        </div>
        <div
          style={{
            marginTop: 36,
            display: "flex",
            flexDirection: "column",
            fontSize: 84,
            fontWeight: 700,
            fontFamily: OG_DISPLAY,
            lineHeight: 1.08,
          }}
        >
          <div>Swedish Language</div>
          <div>Statistics 2026</div>
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 38,
            color: KV.muted,
            maxWidth: 980,
          }}
        >
          50+ figures on speakers, learners, SFI, immigration and English in
          Sweden — every one traced to its primary source.
        </div>
        <div
          style={{
            marginTop: 56,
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
              padding: "18px 40px",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            Swescroll
          </div>
          <div style={{ fontSize: 30, color: KV.muted }}>swescroll.com</div>
        </div>
      </div>
    ),
    { ...size, fonts: OG_FONTS },
  );
}
