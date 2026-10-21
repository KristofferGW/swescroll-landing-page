import { ImageResponse } from "next/og";
import { BACKDROP, KV } from "@/lib/kvallsljus";
import { OG_DISPLAY, OG_FONTS, OG_SANS } from "@/lib/og-font";
import { STRINGS } from "./strings";

export const alt = STRINGS.en.meta.title;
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
          Free practice quiz · 2 minutes
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 92,
            fontWeight: 700,
            fontFamily: OG_DISPLAY,
            lineHeight: 1.06,
            maxWidth: 1000,
          }}
        >
          Could you pass the Swedish citizenship test?
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 38,
            color: KV.muted,
            maxWidth: 950,
          }}
        >
          10 random questions from the Swedish civics test. Most people
          don&apos;t get 10/10.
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
            Start the quiz
          </div>
          <div style={{ fontSize: 30, color: KV.muted }}>
            swescroll.com/citizenship-test
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: OG_FONTS },
  );
}
