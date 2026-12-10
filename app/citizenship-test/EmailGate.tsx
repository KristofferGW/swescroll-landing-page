import Link from "next/link";
import type { LeadState } from "./actions";
import { STRINGS } from "./strings";

const t = STRINGS.en;

export default function EmailGate({
  src,
  score,
  action,
  pending,
  state,
}: {
  src: string | undefined;
  score: number;
  action: (formData: FormData) => void;
  pending: boolean;
  state: LeadState;
}) {
  const error =
    state.status === "invalid" || state.status === "consent" || state.status === "error"
      ? t.gate.errors[state.status]
      : null;

  return (
    <form action={action} className="flex flex-col gap-4">
      <h2 className="font-display text-2xl font-bold leading-snug">
        {t.gate.title}
      </h2>
      <input type="hidden" name="src" value={src ?? ""} />
      <input type="hidden" name="score" value={score} />
      {/* Honeypot — hidden from real users, catnip for bots */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <label htmlFor="quiz-email" className="sr-only">
        {t.gate.emailLabel}
      </label>
      <input
        id="quiz-email"
        type="email"
        name="email"
        required
        autoComplete="email"
        inputMode="email"
        placeholder={t.gate.emailPlaceholder}
        className="w-full rounded-2xl border border-hairline bg-base px-5 py-4 text-base text-ink placeholder:text-muted focus:border-action focus:outline-none"
      />
      <label className="flex items-start gap-2.5 text-sm text-muted">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 size-4 shrink-0 accent-action"
        />
        <span>
          {t.gate.consent}{" "}
          <Link href="/privacy" className="underline hover:text-glow">
            {t.gate.privacy}
          </Link>
        </span>
      </label>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-2xl bg-action px-8 py-4 text-lg font-bold text-ink-dark shadow-[0_5px_0_0_var(--color-action-edge)] transition duration-75 hover:brightness-105 active:translate-y-[4px] active:brightness-90 active:shadow-[0_1px_0_0_var(--color-action-edge)] disabled:opacity-60"
      >
        {pending ? t.gate.submitting : t.gate.submit}
      </button>
      {error && (
        <p role="alert" className="text-sm text-miss">
          {error}
        </p>
      )}
    </form>
  );
}
