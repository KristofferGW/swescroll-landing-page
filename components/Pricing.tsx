import type { Platform } from "@/lib/platform";
import AppStoreButton from "./AppStoreButton";

export default function Pricing({ platform }: { platform: Platform }) {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-6 py-20"
      aria-labelledby="pricing-heading"
    >
      <div className="rounded-3xl border border-navy-700 bg-navy-900/50 p-8 text-center md:p-14">
        <h2
          id="pricing-heading"
          className="font-display text-3xl font-extrabold md:text-5xl"
        >
          Try it free for 7 days.
        </h2>
        <div className="mx-auto mt-10 flex max-w-2xl flex-col justify-center gap-4 sm:flex-row">
          <div className="flex-1 rounded-3xl border border-accent/40 bg-accent/5 p-7">
            <p className="font-display text-3xl font-black">599 kr</p>
            <p className="mt-1 text-muted">per year</p>
            <p className="mt-3 text-sm text-accent">7-day free trial</p>
          </div>
          <div className="flex-1 rounded-3xl border border-navy-700 p-7">
            <p className="font-display text-3xl font-black">149 kr</p>
            <p className="mt-1 text-muted">per month</p>
            <p className="mt-3 text-sm text-muted">no commitment</p>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted">
          Prices outside Sweden are converted by Apple. iPhone only, iOS 26.5 or
          later.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          {platform === "android" ? (
            <a
              href="#android"
              className="inline-block rounded-full bg-accent px-8 py-4 font-display text-lg font-extrabold text-navy-950 shadow-lg shadow-accent/20 transition hover:brightness-105 active:scale-[0.98]"
            >
              Join the Android waitlist
            </a>
          ) : (
            <AppStoreButton variant="primary" location="pricing">
              Download on the App&nbsp;Store
            </AppStoreButton>
          )}
        </div>
      </div>
    </section>
  );
}
