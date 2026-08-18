import Image from "next/image";
import type { Platform } from "@/lib/platform";
import { DEFAULT_LOCKED_APP } from "@/lib/sources";
import AppStoreButton from "./AppStoreButton";
import WaitlistForm from "./WaitlistForm";

export default function Hero({
  platform,
  lockedApp = DEFAULT_LOCKED_APP,
}: {
  platform: Platform;
  lockedApp?: string;
}) {
  // The default hero is a capture of the TikTok lock screen, so any other
  // app name gets the neutral home screen instead — it shows the same
  // mechanic without naming an app the headline contradicts.
  const hero =
    lockedApp === DEFAULT_LOCKED_APP
      ? {
          src: "/screenshots/1tiktokislocked.PNG",
          alt: "Swescroll lock screen: TikTok is locked. Answer Swedish flashcards to earn app time — or spend time you've already earned.",
        }
      : {
          src: "/screenshots/5cantquit.PNG",
          alt: "Swescroll home screen: apps locked, 40 minutes of earned app time, and a button to spend it and unlock the apps.",
        };

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.2fr_1fr] md:pt-24">
      <div>
        <p className="mb-5 font-display text-sm font-extrabold uppercase tracking-[0.2em] text-accent">
          Lock your apps. Learn Swedish. Earn your scroll.
        </p>
        <h1 className="font-display text-5xl font-black leading-[1.05] md:text-7xl">
          {lockedApp} is locked.
        </h1>
        <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted md:text-2xl">
          You were going to scroll anyway. Now it pays in Swedish.
        </p>

        <div className="mt-10 max-w-xl">
          {platform === "android" ? (
            <div className="flex flex-col gap-4">
              <p className="text-ink">
                Swescroll is iPhone-only today. Leave your email and we&apos;ll
                send you one email if it comes to Android.
              </p>
              <WaitlistForm location="hero" />
              <p className="text-sm text-muted">
                On iPhone too?{" "}
                <AppStoreButton variant="secondary" location="hero">
                  Get it on the App Store
                </AppStoreButton>
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <AppStoreButton variant="primary" location="hero">
                  Download on the App&nbsp;Store
                </AppStoreButton>
                {platform === "unknown" && (
                  <a
                    href="#android"
                    className="rounded-full border border-muted/40 px-6 py-3 font-semibold text-ink transition hover:border-accent hover:text-accent"
                  >
                    On Android?
                  </a>
                )}
              </div>
              <p className="text-sm text-muted">
                7-day free trial · iPhone, iOS 26.5 or later
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto w-full max-w-[300px] md:max-w-[340px]">
        <Image
          src={hero.src}
          alt={hero.alt}
          width={1170}
          height={2532}
          priority
          sizes="(max-width: 768px) 300px, 340px"
          className="rounded-[2.2rem] border border-navy-700 shadow-2xl shadow-black/50"
        />
      </div>
    </section>
  );
}
