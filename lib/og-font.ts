import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * The two faces every generated image uses, read once at module load, the
 * way Next's own opengraph-image examples read theirs.
 *
 * Fraunces, cut soft, is the app's display face — it sets the headline and
 * the big numbers, nothing else. Geist carries the rest, standing in for the
 * system face the app uses for everything that isn't a big moment. Both ship
 * in `fonts/` under the OFL.
 *
 * Satori only knows the fonts it is handed, so both have to be here: pass
 * Fraunces alone and the kickers and body come out in a serif too.
 */
const font = (name: string) => readFile(join(process.cwd(), "fonts", name));

const [frauncesBold, geistRegular, geistBold] = await Promise.all([
  font("Fraunces-SoftBold.ttf"),
  font("Geist-Regular.ttf"),
  font("Geist-Bold.ttf"),
]);

/** Ready to spread into an `ImageResponse`'s options. */
export const OG_FONTS = [
  { name: "Geist", data: geistRegular, style: "normal" as const, weight: 400 as const },
  { name: "Geist", data: geistBold, style: "normal" as const, weight: 700 as const },
  { name: "Fraunces", data: frauncesBold, style: "normal" as const, weight: 700 as const },
];

/** The family name to put on a container; `OG_DISPLAY` overrides it. */
export const OG_SANS = "Geist";
export const OG_DISPLAY = "Fraunces";
