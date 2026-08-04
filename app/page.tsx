import { headers } from "next/headers";
import { detectPlatform } from "@/lib/platform";
import Analytics from "@/components/Analytics";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import WhyItSticks from "@/components/WhyItSticks";
import WhatsInside from "@/components/WhatsInside";
import PrivacySection from "@/components/PrivacySection";
import Pricing from "@/components/Pricing";
import WaitlistSection from "@/components/WaitlistSection";
import Footer from "@/components/Footer";

export default async function Home() {
  // Server-side UA detection: the right CTA is in the initial HTML, so there
  // is no flash and the page works with JavaScript disabled.
  const requestHeaders = await headers();
  const platform = detectPlatform(requestHeaders.get("user-agent"));

  return (
    <>
      <Analytics platform={platform} />
      <main>
        <Hero platform={platform} />
        <HowItWorks />
        <WhyItSticks />
        <WhatsInside />
        <PrivacySection />
        <Pricing platform={platform} />
        <WaitlistSection platform={platform} />
      </main>
      <Footer />
    </>
  );
}
