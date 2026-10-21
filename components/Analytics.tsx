"use client";

import { useEffect } from "react";

type PostHog = typeof import("posthog-js").default;

let phPromise: Promise<PostHog> | null = null;

// Lazy-loaded after hydration so posthog-js stays out of the initial bundle.
// Cookieless: memory persistence only, so the site needs no cookie banner.
function getPostHog(): Promise<PostHog> | null {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return null;
  if (!phPromise) {
    phPromise = import("posthog-js").then(({ default: posthog }) => {
      posthog.init(key, {
        api_host: "https://eu.i.posthog.com",
        persistence: "memory",
        capture_pageview: false,
        autocapture: false,
      });
      return posthog;
    });
  }
  return phPromise;
}

export function capture(event: string, properties?: Record<string, unknown>) {
  getPostHog()?.then((ph) => ph.capture(event, properties));
}

// Attaches to every later event in this page session. Both helpers queue on
// the same promise, so a register() call made before capture() wins the race.
export function register(properties: Record<string, unknown>) {
  getPostHog()?.then((ph) => ph.register(properties));
}

export default function Analytics({
  platform,
  inAppBrowser,
  source,
}: {
  platform: string;
  inAppBrowser?: string | null;
  source?: string;
}) {
  useEffect(() => {
    // Registered rather than passed per-event so App Store clicks and
    // waitlist signups carry the source too, not just the pageview.
    if (source) register({ source });
    capture("$pageview", {
      platform,
      ...(inAppBrowser ? { in_app_browser: inAppBrowser } : {}),
      ...(source ? { source } : {}),
    });
  }, [platform, inAppBrowser, source]);
  return null;
}
