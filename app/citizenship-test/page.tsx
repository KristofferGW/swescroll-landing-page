import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
import { pickQuizQuestions } from "@/lib/civics";
import { normalizeSrc } from "@/lib/offers";
import Footer from "@/components/Footer";
import Quiz from "./Quiz";
import { STRINGS } from "./strings";

const t = STRINGS.en;
const PAGE_URL = `${SITE_URL}/citizenship-test`;

// og:image and twitter:image come from ./opengraph-image.tsx automatically.
export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    title: t.meta.title,
    description: t.meta.description,
    url: PAGE_URL,
    siteName: "Swescroll",
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.title,
    description: t.meta.description,
  },
};

/**
 * Rendered per request: reading searchParams opts the route out of
 * prerendering, and that is what gives every visit its own random 10
 * questions without a second round trip.
 */
export default async function CitizenshipTestPage(
  props: PageProps<"/citizenship-test">,
) {
  const { src: rawSrc } = await props.searchParams;
  const src = normalizeSrc(Array.isArray(rawSrc) ? rawSrc[0] : rawSrc);
  const questions = pickQuizQuestions();

  return (
    <>
      <Quiz questions={questions} initialSrc={src} pageUrl={PAGE_URL} />
      <Footer />
    </>
  );
}
