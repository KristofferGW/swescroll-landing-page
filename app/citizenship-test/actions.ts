"use server";

import { addQuizLead, isMailerLiteConfigured } from "@/lib/mailerlite";
import { normalizeSrc, offerFor } from "@/lib/offers";
import { QUIZ_LENGTH } from "@/lib/civics";
import { STRINGS, verdictFor } from "./strings";

export type LeadState =
  | { status: "idle" }
  | { status: "invalid" | "consent" | "error" }
  | { status: "success"; offerUrl: string; offerCode: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function submitQuizLead(
  _prev: LeadState,
  formData: FormData,
): Promise<LeadState> {
  const src = normalizeSrc(formData.get("src"));
  const offer = offerFor(src);

  // Honeypot: real users never fill this hidden field. Pretend it worked
  // without storing anything.
  if (formData.get("company")) return { status: "success", ...offerShape(offer) };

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
      `citizenship-test: MailerLite not configured, lead NOT stored (dev only): ${email} src=${src ?? "none"} score=${score}`,
    );
    return { status: "success", ...offerShape(offer) };
  }

  const result = await addQuizLead({
    email,
    src,
    score,
    band,
    offerCode: offer.code,
    offerUrl: offer.url,
  });

  if (!result.ok) {
    console.error("citizenship-test: lead not stored", result.reason);
    return { status: "error" };
  }
  return { status: "success", ...offerShape(offer) };
}

function offerShape(offer: { code: string; url: string }) {
  return { offerUrl: offer.url, offerCode: offer.code };
}
