import "server-only";
/**
 * MailerLite client for quiz leads. Server-only: reads MAILERLITE_API_KEY
 * and MAILERLITE_GROUP_ID from the environment, never from client code.
 *
 * Custom fields (created by scripts/mailerlite-setup.mjs):
 *   quiz_src, quiz_score, quiz_band, offer_code, offer_url
 * The automation attached to the group can use {$offer_url} in its emails.
 */
const API = "https://connect.mailerlite.com/api";

export type QuizLead = {
  email: string;
  src: string | undefined;
  score: number;
  band: string;
  offerCode: string;
  offerUrl: string;
};

export type LeadResult =
  | { ok: true; created: boolean }
  | { ok: false; reason: "not_configured" | "rejected" | "network" };

export function isMailerLiteConfigured(): boolean {
  return Boolean(process.env.MAILERLITE_API_KEY && process.env.MAILERLITE_GROUP_ID);
}

export async function addQuizLead(lead: QuizLead): Promise<LeadResult> {
  const key = process.env.MAILERLITE_API_KEY;
  const group = process.env.MAILERLITE_GROUP_ID;
  if (!key || !group) return { ok: false, reason: "not_configured" };

  const body = {
    email: lead.email,
    status: "active",
    groups: [group],
    fields: {
      quiz_src: lead.src ?? "none",
      quiz_score: lead.score,
      quiz_band: lead.band,
      offer_code: lead.offerCode,
      offer_url: lead.offerUrl,
    },
  };

  try {
    const res = await fetch(`${API}/subscribers`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 201) return { ok: true, created: true };
    if (res.status === 200) return { ok: true, created: false };
    // Status only: the response body can echo the address back.
    console.error("mailerlite: rejected lead", res.status);
    return { ok: false, reason: "rejected" };
  } catch (err) {
    console.error("mailerlite: request failed", err);
    return { ok: false, reason: "network" };
  }
}
