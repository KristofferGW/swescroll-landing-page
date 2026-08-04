export type Platform = "ios" | "android" | "unknown";

// iPadOS Safari reports as macOS, so iPads land in "unknown" — that's fine,
// the app is iPhone-only and "unknown" still leads with the App Store link.
export function detectPlatform(ua: string | null): Platform {
  if (!ua) return "unknown";
  if (/iPhone|iPod/i.test(ua)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "unknown";
}
