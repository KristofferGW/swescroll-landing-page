import type { Platform } from "@/lib/platform";
import AppStoreButton, {
  PlayStoreButton,
  StoreButtonPair,
} from "./StoreButtons";

export default function Pricing({ platform }: { platform: Platform }) {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-6 py-20"
      aria-labelledby="pricing-heading"
    >
      <div className="rounded-3xl border border-hairline bg-raised/60 p-8 text-center md:p-14">
        <h2
          id="pricing-heading"
          className="font-display text-3xl font-bold md:text-5xl"
        >
          Try it free for 7 days.
        </h2>
        <div className="mx-auto mt-10 flex max-w-2xl flex-col justify-center gap-4 sm:flex-row">
          <div className="flex-1 rounded-3xl border border-glow/40 bg-glow/8 p-7">
            <p className="font-display text-3xl font-bold">599 kr</p>
            <p className="mt-1 text-muted">per year</p>
            <p className="mt-3 text-sm text-glow">7-day free trial</p>
          </div>
          {/* Yellow stays on the store button below: it is the thing to tap. */}
          <div className="flex-1 rounded-3xl border border-hairline p-7">
            <p className="font-display text-3xl font-bold">149 kr</p>
            <p className="mt-1 text-muted">per month</p>
            <p className="mt-3 text-sm text-muted">no commitment</p>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted">
          Prices outside Sweden are converted by the store. iPhone, iOS 26.5 or
          later — and Android.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          {platform === "android" ? (
            <PlayStoreButton variant="primary" location="pricing">
              Get it on Google&nbsp;Play
            </PlayStoreButton>
          ) : platform === "ios" ? (
            <AppStoreButton variant="primary" location="pricing">
              Download on the App&nbsp;Store
            </AppStoreButton>
          ) : (
            <StoreButtonPair variant="primary" location="pricing" />
          )}
        </div>
      </div>
    </section>
  );
}
