import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/config";
import { isTrafficSource } from "@/lib/sources";
import LandingPage from "@/components/LandingPage";

// Same content as the home page, so send search engines to the original and
// keep the attribution URLs out of the index.
export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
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
