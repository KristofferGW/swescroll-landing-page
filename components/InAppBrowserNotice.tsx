"use client";

import { useState, useSyncExternalStore } from "react";
import {
  detectInAppBrowser,
  detectPlatform,
  type InAppBrowser,
} from "@/lib/platform";

const COPY: Record<InAppBrowser, { name: string; menuItem: string }> = {
  tiktok: { name: "TikTok's browser", menuItem: "Open in browser" },
  instagram: {
    name: "Instagram's browser",
    menuItem: "Open in external browser",
  },
};

// The user agent never changes during a visit, so there is nothing to watch.
const subscribe = () => () => {};

function detectOnClient(): InAppBrowser | null {
  const ua = navigator.userAgent;
  return detectPlatform(ua) === "ios" ? detectInAppBrowser(ua) : null;
}

/**
 * Floating notice for iOS visitors inside the TikTok or Instagram in-app
 * browser, where App Store links silently fail.
 *
 * Two modes: pages that already read request headers pass `browser`
 * (server-rendered — no flash, works without JS). Static pages omit the
 * prop and the notice detects the webview itself after hydration.
 * Fixed positioning keeps it out of the layout, so no CLS in either mode.
 */
export default function InAppBrowserNotice({
  browser,
}: {
  browser?: InAppBrowser | null;
}) {
  const onClient = useSyncExternalStore(subscribe, detectOnClient, () => null);
  const [dismissed, setDismissed] = useState(false);
  const detected = browser === undefined ? onClient : browser;

  if (!detected || dismissed) return null;
  const copy = COPY[detected];

  return (
    <div className="fixed inset-x-3 top-3 z-50 mx-auto max-w-xl animate-[notice-in_0.45s_ease-out] motion-reduce:animate-none">
      <div
        role="status"
        className="flex items-start gap-3.5 rounded-2xl border border-glow/40 bg-raised/95 p-4 pr-3 shadow-2xl shadow-black/60 backdrop-blur"
      >
        <span
          aria-hidden="true"
          className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-glow/15"
        >
          <svg width="16" height="4" viewBox="0 0 16 4" className="fill-action">
            <circle cx="2" cy="2" r="1.7" />
            <circle cx="8" cy="2" r="1.7" />
            <circle cx="14" cy="2" r="1.7" />
          </svg>
        </span>
        <p className="text-sm leading-relaxed text-muted">
          <span className="font-semibold text-ink">
            {copy.name} can&apos;t open the App&nbsp;Store.
          </span>{" "}
          Tap{" "}
          <span className="inline-flex h-5 min-w-7 items-center justify-center rounded-md border border-ink/25 align-text-bottom font-semibold text-ink">
            ⋯
          </span>{" "}
          at the top right and choose{" "}
          <span className="whitespace-nowrap font-semibold text-ink">
            {copy.menuItem}
          </span>
          .
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss"
          className="shrink-0 rounded-full p-1.5 text-muted transition hover:text-ink"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M2 2l10 10M12 2L2 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
