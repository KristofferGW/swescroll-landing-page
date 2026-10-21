import { ImageResponse } from "next/og";
import { BACKDROP, KV } from "@/lib/kvallsljus";
import { OG_DISPLAY, OG_FONTS, OG_SANS } from "@/lib/og-font";
import { lockedAppFor } from "@/lib/sources";

export const alt =
  "Swescroll — Lock your apps. Learn Swedish. Earn your scroll.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage({
  params,
}: {
  params: Promise<{ source: string }>;
}) {
  const { source } = await params;
  const lockedApp = lockedAppFor(source);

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
          Lock your apps. Learn Swedish. Earn your scroll.
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 104,
            fontWeight: 700,
            fontFamily: OG_DISPLAY,
            lineHeight: 1.05,
          }}
        >
          {`${lockedApp} is locked.`}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 40,
            color: KV.muted,
            maxWidth: 900,
          }}
        >
          You were going to scroll anyway. Now it pays in Swedish.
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
          <div style={{ fontSize: 30, color: KV.muted }}>
            8,400+ words · A1 to C2 · iPhone & Android
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: OG_FONTS },
  );
}
