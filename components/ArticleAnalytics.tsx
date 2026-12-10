"use client";

import { useEffect } from "react";
import { capture } from "./Analytics";
import { detectInAppBrowser, detectPlatform } from "@/lib/platform";

// Articles are fully static, so platform detection happens client-side
// here instead of via request headers like on the home page.
export default function ArticleAnalytics({ page }: { page: string }) {
  useEffect(() => {
    const inAppBrowser = detectInAppBrowser(navigator.userAgent);
    capture("$pageview", {
      platform: detectPlatform(navigator.userAgent),
      page,
      ...(inAppBrowser ? { in_app_browser: inAppBrowser } : {}),
    });
  }, [page]);
  return null;
}
