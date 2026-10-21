/**
 * Kvällsljus in plain hexes, for the images we generate server-side
 * (`opengraph-image.tsx`, the Pinterest pins). The CSS side of the same
 * palette lives in `app/globals.css`; both mirror `DS.Palette` and
 * `DS.Poster` in ../swescroll/App/DesignSystem.swift, so when the app's
 * colours move, these three move together.
 *
 * The rules travel with the colours: yellow is only the thing to tap next,
 * earned time is always mint, and a poster is one flat colour — never a
 * gradient.
 */
export const KV = {
  base: "#15110E",
  raised: "#221B17",
  raisedEdge: "#0B0907",
  hairline: "#2E2621",
  ink: "#FFF4E6",
  muted: "#D0C7BB",
  inkDark: "#221A14",
  action: "#FFC93C",
  time: "#5ED39B",
  miss: "#FF8A73",
  glow: "#FF9F5A",
} as const;

/** The poster colours cards rotate through, in rotation order. */
export const POSTER = {
  falurod: "#8E2E1E",
  granskog: "#1F4D3B",
  sommarnatt: "#4A3A6E",
  havre: "#E9DCC0",
  fjallbla: "#2A5472",
  lingon: "#8C2240",
  skargard: "#1C5A5B",
} as const;

/**
 * The backdrop: the base with the lamp glow above it, as `KvallBackdrop()`
 * paints it. A radial gradient from the top edge, not a field gradient —
 * posters and cards stay flat.
 */
export const BACKDROP =
  `radial-gradient(90% 55% at 50% 0%, rgba(255, 159, 90, 0.16) 0%, rgba(255, 159, 90, 0) 70%), ${KV.base}`;
