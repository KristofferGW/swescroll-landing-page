import type { Platform } from "@/lib/platform";
import WaitlistForm from "./WaitlistForm";

export default function WaitlistSection({ platform }: { platform: Platform }) {
  return (
    <section
      id="android"
      className="mx-auto w-full max-w-6xl scroll-mt-10 px-6 py-20"
      aria-labelledby="android-heading"
    >
      <div className="mx-auto max-w-2xl rounded-3xl border border-navy-700 bg-navy-900/50 p-8 md:p-12">
        <h2
          id="android-heading"
          className="font-display text-3xl font-extrabold md:text-4xl"
        >
          {platform === "android" ? "You're on Android." : "On Android?"}
        </h2>
        <p className="mt-4 leading-relaxed text-muted">
          Swescroll is iPhone-only today, and whether an Android version gets
          built depends partly on how many people ask for it. Leave your
          email and we&apos;ll send you one email if it&apos;s ready — that&apos;s
          the whole deal.
        </p>
        <div className="mt-8">
          <WaitlistForm location="android-section" />
        </div>
      </div>
    </section>
  );
}
