import { headers } from "next/headers";
import { detectInAppBrowser, detectPlatform } from "@/lib/platform";
import { headlineFor, heroFor, lockedAppFor } from "@/lib/sources";
import Analytics from "@/components/Analytics";
import InAppBrowserNotice from "@/components/InAppBrowserNotice";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import WhyItSticks from "@/components/WhyItSticks";
import WhatsInside from "@/components/WhatsInside";
import PrivacySection from "@/components/PrivacySection";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

/**
 * The landing page body, shared by `/` and the attribution entry points
 * such as `/sophie`. Those differ only in the `source` handed to analytics.
 */
export default async function LandingPage({ source }: { source?: string }) {
  // Server-side UA detection: the right CTA is in the initial HTML, so there
  // is no flash and the page works with JavaScript disabled.
  const requestHeaders = await headers();
  const ua = requestHeaders.get("user-agent");
  const platform = detectPlatform(ua);
  // Only iOS visitors get the notice: Play links open the Play app from
  // inside these webviews, App Store links silently fail.
  const inAppBrowser = platform === "ios" ? detectInAppBrowser(ua) : null;
  const lockedApp = lockedAppFor(source);
  const hero = heroFor(source);
  const headline = headlineFor(source);

  return (
    <>
      <Analytics
        platform={platform}
        inAppBrowser={inAppBrowser}
        source={source}
      />
      <InAppBrowserNotice browser={inAppBrowser} />
      <main>
        <Hero platform={platform} headline={headline} hero={hero} />
        <HowItWorks lockedApp={lockedApp} />
        <WhyItSticks />
        <WhatsInside />
        <PrivacySection />
        <Pricing platform={platform} />
      </main>
      <Footer />
    </>
  );
}
