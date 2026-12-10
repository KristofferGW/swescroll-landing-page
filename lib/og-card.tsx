import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { BACKDROP, KV } from "./kvallsljus";
import { OG_DISPLAY, OG_FONTS, OG_SANS } from "./og-font";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

type OgCard = {
  /** Small caps line above the headline. */
  kicker: string;
  /** One entry per line; a single string wraps on its own. */
  headline: string | string[];
  headlineSize: number;
  /** Line under the headline. Satori needs flex on any nested container. */
  body: ReactNode;
  /** Yellow chip, bottom left. */
  badge?: string;
  /** Text beside the chip. */
  footnote?: string;
};

/** The one layout behind every `opengraph-image.tsx` on the site. */
export function ogCard({
  kicker,
  headline,
  headlineSize,
  body,
  badge = "Swescroll",
  footnote = "swescroll.com",
}: OgCard) {
  const lines = typeof headline === "string" ? [headline] : headline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "56px 80px",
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
          {kicker}
        </div>
        <div
          style={{
            marginTop: 36,
            display: "flex",
            flexDirection: "column",
            maxWidth: 1040,
            fontSize: headlineSize,
            fontWeight: 700,
            fontFamily: OG_DISPLAY,
            lineHeight: 1.06,
          }}
        >
          {lines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        <div
          style={{
            marginTop: 28,
            display: "flex",
            maxWidth: 980,
            fontSize: 38,
            color: KV.muted,
          }}
        >
          {body}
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
            {badge}
          </div>
          <div style={{ fontSize: 30, color: KV.muted }}>{footnote}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: OG_FONTS },
  );
}

/** The landing page card, which names the app the visitor came from. */
export function landingOgCard(lockedApp: string) {
  return ogCard({
    kicker: "Lock your apps. Learn Swedish. Earn your scroll.",
    headline: `${lockedApp} is locked.`,
    headlineSize: 104,
    body: "You were going to scroll anyway. Now it pays in Swedish.",
    footnote: "8,400+ words · A1 to C2 · iPhone & Android",
  });
}
