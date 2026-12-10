import "server-only";

/**
 * Apple subscription offer codes for the citizenship quiz reward.
 *
 * The codes come from QUIZ_OFFER_CODES, a JSON object that maps a `?src=`
 * value to its code, with `default` for everything else:
 *
 *   QUIZ_OFFER_CODES={"default":"CODE","en":"CODE_EN"}
 *
 * The redemption link is built here and handed to the client only after a
 * lead is submitted, so a code never sits in the page HTML or in the repo.
 */
const APP_STORE_APP_ID = "6788028268";

export type Offer = { code: string; url: string };

/** Short lowercase token, e.g. "en", "es", "tiktok_fr". Anything else is dropped. */
const SRC_RE = /^[a-z0-9_-]{1,24}$/;

export function normalizeSrc(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const src = raw.trim().toLowerCase();
  return SRC_RE.test(src) ? src : undefined;
}

function readOfferCodes(): Map<string, string> {
  const raw = process.env.QUIZ_OFFER_CODES;
  if (!raw) return new Map();
  try {
    return new Map(
      Object.entries(JSON.parse(raw) as Record<string, unknown>).filter(
        (entry): entry is [string, string] =>
          typeof entry[1] === "string" && entry[1] !== "",
      ),
    );
  } catch {
    console.error("offers: QUIZ_OFFER_CODES is not valid JSON");
    return new Map();
  }
}

function redemptionUrl(code: string): string {
  const url = new URL("https://apps.apple.com/redeem");
  url.searchParams.set("ctx", "offercodes");
  url.searchParams.set("id", APP_STORE_APP_ID);
  url.searchParams.set("code", code);
  return url.toString();
}

/** The offer for a traffic source, or null when no code is configured. */
export function offerFor(src: string | undefined): Offer | null {
  const codes = readOfferCodes();
  const code = (src && codes.get(src)) ?? codes.get("default");
  return code ? { code, url: redemptionUrl(code) } : null;
}
