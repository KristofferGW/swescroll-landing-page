export type Platform = "ios" | "android" | "unknown";
export type InAppBrowser = "tiktok" | "instagram";

// iPadOS Safari reports as macOS, so iPads land in "unknown" — that's fine,
// the app is iPhone-only and "unknown" still leads with the App Store link.
export function detectPlatform(ua: string | null): Platform {
  if (!ua) return "unknown";
  if (/iPhone|iPod/i.test(ua)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "unknown";
}

// In-app webviews where App Store links silently fail. Instagram puts its
// name in the UA outright; TikTok identifies as musical_ly (iOS), trill
// (Android) or a Bytedance webview string.
export function detectInAppBrowser(ua: string | null): InAppBrowser | null {
  if (!ua) return null;
  if (/instagram/i.test(ua)) return "instagram";
  if (/musical_ly|bytedance|ttwebview|trill/i.test(ua)) return "tiktok";
  return null;
}
