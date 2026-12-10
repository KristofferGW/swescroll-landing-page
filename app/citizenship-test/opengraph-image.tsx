import { ogCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-card";
import { STRINGS } from "./strings";

export const alt = STRINGS.en.meta.title;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return ogCard({
    kicker: "Free practice quiz · 2 minutes",
    headline: STRINGS.en.meta.title,
    headlineSize: 84,
    body: "10 random questions from the Swedish civics test. Most people don't get 10/10.",
    badge: "Start the quiz",
    footnote: "swescroll.com/citizenship-test",
  });
}
