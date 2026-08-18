import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isTrafficSource } from "@/lib/sources";
import LandingPage from "@/components/LandingPage";

// Kept out of the index rather than canonicalised: Google treats noindex and
// rel=canonical as contradictory signals, and the risk of a stray noindex
// being consolidated onto the home page is not worth taking. These URLs are
// shared on social, where outbound links are nofollow anyway, so there is no
// meaningful link equity to preserve.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default async function SourceLandingPage({
  params,
}: {
  params: Promise<{ source: string }>;
}) {
  const { source } = await params;
  if (!isTrafficSource(source)) notFound();

  return <LandingPage source={source} />;
}
