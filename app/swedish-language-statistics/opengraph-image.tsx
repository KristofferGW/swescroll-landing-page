import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-card";

export const alt =
  "Swedish Language Statistics 2026 — verified figures from primary sources";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return ogCard({
    kicker: "Updated for 2026",
    headline: ["Swedish Language", "Statistics 2026"],
    headlineSize: 84,
    body: "50+ figures on speakers, learners, SFI and immigration, each traced to its primary source.",
  });
}
