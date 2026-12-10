"use server";

import { addQuizLead, isMailerLiteConfigured } from "@/lib/mailerlite";
import { APP_STORE_URL } from "@/lib/config";
import { normalizeSrc, offerFor, type Offer } from "@/lib/offers";
import { QUIZ_LENGTH } from "@/lib/civics";
import { STRINGS, verdictFor } from "./strings";

export type LeadState =
  | { status: "idle" }
  | { status: "invalid" | "consent" | "error" }
  | { status: "success"; offer: Offer | null };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function submitQuizLead(
  _prev: LeadState,
  formData: FormData,
): Promise<LeadState> {
  const src = normalizeSrc(formData.get("src"));
  const offer = offerFor(src);

  // Honeypot: real users never fill this hidden field. Pretend it worked
  // without storing anything.
  if (formData.get("company")) return { status: "success", offer };

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return { status: "invalid" };
  }
  if (formData.get("consent") !== "on") {
    return { status: "consent" };
  }

  const rawScore = Number(formData.get("score"));
  const score = Number.isInteger(rawScore)
    ? Math.min(Math.max(rawScore, 0), QUIZ_LENGTH)
    : 0;
  const band = verdictFor(score, STRINGS.en).band;

  // Local development without MailerLite credentials: let the flow through so
  // the answers screen can be worked on, but say so loudly. Production
  // without credentials returns an error instead of silently dropping leads.
  if (!isMailerLiteConfigured() && process.env.NODE_ENV === "development") {
    console.warn(
      `citizenship-test: MailerLite not configured, lead NOT stored (dev only): src=${src ?? "none"} score=${score}`,
    );
    return { status: "success", offer };
  }

  const result = await addQuizLead({
    email,
    src,
    score,
    band,
    offerCode: offer?.code ?? "",
    // The welcome email links here, so it always needs somewhere to go.
    offerUrl: offer?.url ?? APP_STORE_URL,
  });

  if (!result.ok) {
    console.error("citizenship-test: lead not stored", result.reason);
    return { status: "error" };
  }
  return { status: "success", offer };
}
