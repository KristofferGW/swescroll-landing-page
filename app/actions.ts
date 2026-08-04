"use server";

import { getRedis } from "@/lib/redis";

export type WaitlistState = {
  status: "idle" | "success" | "duplicate" | "invalid" | "consent" | "error";
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function joinWaitlist(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  // Honeypot: real users never fill this hidden field.
  if (formData.get("company")) return { status: "success" };

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return { status: "invalid" };
  }
  if (formData.get("consent") !== "on") {
    return { status: "consent" };
  }

  const redis = getRedis();
  if (!redis) {
    console.error("waitlist: Redis is not configured");
    return { status: "error" };
  }

  try {
    const added = await redis.sadd("waitlist:android", email);
    if (added === 0) return { status: "duplicate" };
    await redis.hset("waitlist:android:joined_at", {
      [email]: new Date().toISOString(),
    });
    return { status: "success" };
  } catch (err) {
    console.error("waitlist: failed to store email", err);
    return { status: "error" };
  }
}
