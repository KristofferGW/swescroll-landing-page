import { landingOgCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-card";
import { lockedAppFor } from "@/lib/sources";

export const alt =
  "Swescroll — Lock your apps. Learn Swedish. Earn your scroll.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OgImage({
  params,
}: {
  params: Promise<{ source: string }>;
}) {
  const { source } = await params;
  return landingOgCard(lockedAppFor(source));
}
