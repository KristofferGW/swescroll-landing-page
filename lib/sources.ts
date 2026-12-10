// Attribution entry points. /sophie and friends serve the landing page but
// keep their own URL, so a visit can be credited to whatever sent it.
// Adding one is two edits: the union below, and an entry in the record.
export type TrafficSource = "sophie" | "pinterest";

export type HeroImage = { src: string; alt: string };

type SourceConfig = {
  /** App named in the first "how it works" step. Also builds the headline. */
  lockedApp?: string;
  /** Overrides the headline outright, when naming one app will not do. */
  headline?: string;
  /** Lock-screen capture for that app. See heroFor() for the fallback. */
  hero?: HeroImage;
};

export const DEFAULT_LOCKED_APP = "TikTok";

// The default headline names no single app — visitors arrive from many, and
// "Social media apps" covers all of them. Sources that come from one known
// app get its name instead, via lockedApp.
export const DEFAULT_HEADLINE = "Social media apps are locked.";

const DEFAULT_HERO: HeroImage = {
  src: "/screenshots/1tiktokislocked.PNG",
  alt: "Swescroll lock screen: TikTok is locked. Answer Swedish flashcards to earn app time, or borrow 10 minutes and pay it back with cards.",
};

// Used when a source renames the locked app but has no capture of its own —
// the default hero says "TikTok is locked" and would contradict the
// headline, so fall back to the home screen, which names no app at all.
const APP_NEUTRAL_HERO: HeroImage = {
  src: "/screenshots/5cantquit.PNG",
  alt: "Swescroll home screen: apps locked, 40 minutes of earned app time, and a button to spend it and unlock the apps.",
};

export const TRAFFIC_SOURCES: Record<TrafficSource, SourceConfig> = {
  sophie: {},
  // No Pinterest capture of the current lock screen yet, so this falls back
  // to the home screen, which names no app (see heroFor). Drop a
  // pinterest_hero.PNG in public/screenshots and add `hero` back when there
  // is one.
  pinterest: { lockedApp: "Pinterest" },
};

export function isTrafficSource(value: string): value is TrafficSource {
  return Object.hasOwn(TRAFFIC_SOURCES, value);
}

function configFor(source?: string): SourceConfig {
  return source && isTrafficSource(source) ? TRAFFIC_SOURCES[source] : {};
}

export function lockedAppFor(source?: string): string {
  return configFor(source).lockedApp ?? DEFAULT_LOCKED_APP;
}

/**
 * Kept separate from lockedApp because the two disagree grammatically: one
 * app is locked, several apps are locked.
 */
export function headlineFor(source?: string): string {
  const config = configFor(source);
  if (config.headline) return config.headline;
  return config.lockedApp ? `${config.lockedApp} is locked.` : DEFAULT_HEADLINE;
}

export function heroFor(source?: string): HeroImage {
  const config = configFor(source);
  if (config.hero) return config.hero;
  return config.lockedApp && config.lockedApp !== DEFAULT_LOCKED_APP
    ? APP_NEUTRAL_HERO
    : DEFAULT_HERO;
}
