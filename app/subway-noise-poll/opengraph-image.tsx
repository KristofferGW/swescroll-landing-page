import { KV } from "@/lib/kvallsljus";
import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-card";
import { OG_DISPLAY } from "@/lib/og-font";

export const alt =
  "Poll: what noise level should the Swedish subway be? Knäpptyst — dead silent — wins with 61%";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return ogCard({
    kicker: "Sweden has voted",
    headline: ["How loud should the", "subway be?"],
    headlineSize: 76,
    body: (
      <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
        <div
          style={{
            fontSize: 92,
            fontWeight: 700,
            fontFamily: OG_DISPLAY,
            color: KV.glow,
          }}
        >
          61%
        </div>
        <div style={{ fontSize: 46, fontWeight: 700, color: KV.ink }}>
          knäpptyst — dead silent
        </div>
      </div>
    ),
    footnote: "swescroll.com · a joke poll, affectionately",
  });
}
