import { landingOgCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-card";
import { DEFAULT_LOCKED_APP } from "@/lib/sources";

export const alt =
  "Swescroll — Lock your apps. Learn Swedish. Earn your scroll.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return landingOgCard(DEFAULT_LOCKED_APP);
}
