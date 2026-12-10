import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-card";

export const alt = "9 Ways to Learn Swedish Fast (Without Moving to Sweden)";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return ogCard({
    kicker: "Learn Swedish fast",
    headline: "9 Ways to Learn Swedish Fast",
    headlineSize: 76,
    body: "Real speaking ability in about 90 minutes a day — no move to Stockholm needed.",
  });
}
