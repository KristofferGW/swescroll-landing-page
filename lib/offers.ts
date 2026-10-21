/**
 * Apple subscription offer codes for the citizenship quiz reward.
 *
 * Server-only: the redemption link is built here and handed to the client
 * only after a lead is submitted, so the code never sits in the page HTML.
 *
 * TODO(kriw): replace the PLACEHOLDER codes with real offer codes from
 * App Store Connect (Subscriptions → Offer Codes). Each TikTok account's
 * `?src=` value maps to its own code; anything else falls back to `default`.
 */
export const APP_STORE_APP_ID = "6788028268";

const OFFER_CODES: Record<string, string> = {
  default: "PLACEHOLDER",
  en: "PLACEHOLDER",
  es: "PLACEHOLDER",
  fr: "PLACEHOLDER",
};

/** Short lowercase token, e.g. "en", "es", "tiktok_fr". Anything else is dropped. */
const SRC_RE = /^[a-z0-9_-]{1,24}$/;

export function normalizeSrc(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const src = raw.trim().toLowerCase();
  return SRC_RE.test(src) ? src : undefined;
}

export function offerCodeFor(src: string | undefined): string {
  return (src && OFFER_CODES[src]) || OFFER_CODES.default;
}

export function redemptionUrl(code: string): string {
  const url = new URL("https://apps.apple.com/redeem");
  url.searchParams.set("ctx", "offercodes");
  url.searchParams.set("id", APP_STORE_APP_ID);
  url.searchParams.set("code", code);
  return url.toString();
}

export function offerFor(src: string | undefined) {
  const code = offerCodeFor(src);
  return { code, url: redemptionUrl(code) };
}
