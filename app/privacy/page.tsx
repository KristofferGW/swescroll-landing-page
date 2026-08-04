import type { Metadata } from "next";
import { APP_PRIVACY_URL, SUPPORT_EMAIL } from "@/lib/config";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy policy — swescroll.com",
  description:
    "How swescroll.com handles the Android waitlist and site analytics. The Swescroll app has its own privacy policy.",
};

export default function PrivacyPage() {
  return (
    <>
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <a href="/" className="text-sm text-muted hover:text-accent">
          ← swescroll.com
        </a>
        <h1 className="mt-6 font-display text-4xl font-black md:text-5xl">
          Privacy policy
        </h1>
        <p className="mt-3 text-sm text-muted">Last updated: 4 August 2026</p>

        <div className="mt-10 flex flex-col gap-10 leading-relaxed text-muted [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-ink">
          <section>
            <h2>What this policy covers</h2>
            <p className="mt-3">
              This policy covers this website, swescroll.com, and nothing else.
              The Swescroll iOS app has its own privacy policy at{" "}
              <a
                href={APP_PRIVACY_URL}
                className="underline hover:text-accent"
              >
                tinywave.io/swescroll/privacy
              </a>
              , which describes what the app itself does and doesn&apos;t
              collect.
            </p>
            <p className="mt-3">
              The data controller for this website is Tinywave AB, Sweden. You
              can reach us at{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="underline hover:text-accent"
              >
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section>
            <h2>The Android waitlist</h2>
            <p className="mt-3">
              If you join the Android waitlist, we store your email address and
              the time you signed up. We use it for exactly one thing: sending
              you one email if Swescroll becomes available on Android. No
              newsletter, no marketing, nothing else.
            </p>
            <p className="mt-3">
              The legal basis is your consent — the checkbox you tick when you
              sign up. You can withdraw it at any time by emailing{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="underline hover:text-accent"
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              and we&apos;ll delete your address.
            </p>
            <p className="mt-3">
              Addresses are stored with Upstash (Redis, hosted in the EU),
              provisioned through Vercel, which also hosts this site. We keep
              them until we&apos;ve sent that one email, until you ask us to
              delete yours, or until we decide an Android version isn&apos;t
              happening — whichever comes first. We don&apos;t share the list
              with anyone.
            </p>
          </section>

          <section>
            <h2>Analytics</h2>
            <p className="mt-3">
              We use PostHog (EU cloud, hosted in the European Union) to
              understand how the site is used: page views, which platform
              visitors are on (iPhone, Android, or desktop), clicks on the App
              Store link, and waitlist signups as a count. Your email address is
              never included in analytics data.
            </p>
            <p className="mt-3">
              Analytics runs without cookies or any persistent identifiers —
              nothing is stored on your device, which is why this site has no
              cookie banner. Data is anonymous and we can&apos;t tie it back to
              you.
            </p>
          </section>

          <section>
            <h2>Cookies</h2>
            <p className="mt-3">This site sets no cookies.</p>
          </section>

          <section>
            <h2>Your rights</h2>
            <p className="mt-3">
              Under the GDPR you can ask us what we hold about you, ask us to
              correct it, ask us to delete it, or withdraw your consent. For
              this site, what we could hold about you is at most one email
              address. Email{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="underline hover:text-accent"
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              and we&apos;ll sort it out. You also have the right to lodge a
              complaint with your supervisory authority — in Sweden, that&apos;s
              IMY (Integritetsskyddsmyndigheten).
            </p>
          </section>

          <section>
            <h2>Changes</h2>
            <p className="mt-3">
              If this policy changes, the new version appears here with an
              updated date. If we ever wanted to use waitlist addresses for
              anything beyond that one email, we would ask for your consent
              first.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
