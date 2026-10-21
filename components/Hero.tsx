import Image from "next/image";
import type { Platform } from "@/lib/platform";
import { DEFAULT_HEADLINE, heroFor, type HeroImage } from "@/lib/sources";
import AppStoreButton, {
  PlayStoreButton,
  StoreButtonPair,
} from "./StoreButtons";

export default function Hero({
  platform,
  headline = DEFAULT_HEADLINE,
  hero = heroFor(),
}: {
  platform: Platform;
  headline?: string;
  hero?: HeroImage;
}) {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.2fr_1fr] md:pt-24">
      <div>
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-glow">
          Lock your apps. Learn Swedish. Earn your scroll.
        </p>
        <h1 className="font-display text-5xl font-bold leading-[1.05] md:text-7xl">
          {headline}
        </h1>
        <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted md:text-2xl">
          You were going to scroll anyway. Now it pays in Swedish.
        </p>

        <div className="mt-10 max-w-xl">
          {platform === "android" ? (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <PlayStoreButton variant="primary" location="hero">
                  Get it on Google&nbsp;Play
                </PlayStoreButton>
              </div>
              <p className="text-sm text-muted">7-day free trial</p>
              <p className="text-sm text-muted">
                On iPhone too?{" "}
                <AppStoreButton variant="secondary" location="hero">
                  Get it on the App&nbsp;Store
                </AppStoreButton>
              </p>
            </div>
          ) : platform === "ios" ? (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <AppStoreButton variant="primary" location="hero">
                  Download on the App&nbsp;Store
                </AppStoreButton>
              </div>
              <p className="text-sm text-muted">
                7-day free trial · iPhone, iOS 26.5 or later
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <StoreButtonPair variant="primary" location="hero" />
              <p className="text-sm text-muted">
                7-day free trial · iPhone and Android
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
          className="rounded-[2.2rem] border border-hairline shadow-2xl shadow-black/50"
        />
      </div>
    </section>
  );
}
