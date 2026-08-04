"use client";

import { useActionState, useEffect } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/actions";
import { capture } from "./Analytics";

const MESSAGES: Record<Exclude<WaitlistState["status"], "idle">, string> = {
  success: "Done. One email, if and when Swescroll comes to Android.",
  duplicate: "You're already on the list. Nothing more to do.",
  invalid: "That doesn't look like an email address. Check it and try again.",
  consent: "Tick the box so we know you actually want the email.",
  error: "Something went wrong on our end. Try again in a minute.",
};

export default function WaitlistForm({ location }: { location: string }) {
  const [state, formAction, pending] = useActionState<WaitlistState, FormData>(
    joinWaitlist,
    { status: "idle" },
  );

  useEffect(() => {
    if (state.status === "success") {
      capture("waitlist_signup", { location });
    }
  }, [state.status, location]);

  if (state.status === "success" || state.status === "duplicate") {
    return (
      <p
        role="status"
        className="rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4 text-ink"
      >
        {MESSAGES[state.status]}
      </p>
    );
  }

  const error =
    state.status === "idle" ? null : MESSAGES[state.status];

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`email-${location}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${location}`}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full flex-1 rounded-full border border-muted/40 bg-navy-950/60 px-5 py-3.5 text-ink placeholder:text-muted focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-accent px-7 py-3.5 font-display font-extrabold text-navy-950 transition hover:brightness-105 active:scale-[0.98] disabled:opacity-60"
        >
          {pending ? "Adding…" : "Notify me"}
        </button>
      </div>
      {/* Honeypot — hidden from real users, catnip for bots */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <label className="flex items-start gap-2.5 text-sm text-muted">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 size-4 accent-[#ffcc00]"
        />
        <span>
          Email me once if Swescroll becomes available on Android. That&apos;s
          the only thing this address is used for.{" "}
          <a href="/privacy" className="underline hover:text-accent">
            Privacy policy
          </a>
        </span>
      </label>
      {error && (
        <p role="alert" className="text-sm text-[#ff9d9d]">
          {error}
        </p>
      )}
    </form>
  );
}
