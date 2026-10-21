"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { capture, register } from "@/components/Analytics";
import InAppBrowserNotice from "@/components/InAppBrowserNotice";
import { APP_STORE_URL } from "@/lib/config";
import type { QuizQuestion } from "@/lib/civics";
import { detectInAppBrowser, detectPlatform } from "@/lib/platform";
import { submitQuizLead, type LeadState } from "./actions";
import { STRINGS, verdictFor } from "./strings";

const t = STRINGS.en;
const SRC_STORAGE_KEY = "swescroll:quiz:src";

type Stage = "landing" | "quiz" | "result";

export default function Quiz({
  questions,
  initialSrc,
  pageUrl,
}: {
  questions: QuizQuestion[];
  initialSrc?: string;
  pageUrl: string;
}) {
  const total = questions.length;
  const [src, setSrc] = useState<string | undefined>(initialSrc);
  const [stage, setStage] = useState<Stage>("landing");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array(total).fill(null),
  );
  const [shareLabel, setShareLabel] = useState<string>(t.score.share);
  const topRef = useRef<HTMLDivElement>(null);

  const [lead, submitLead, pending] = useActionState<LeadState, FormData>(
    submitQuizLead,
    { status: "idle" },
  );

  const score = answers.reduce<number>(
    (sum, a, i) => sum + (a === questions[i].correctIndex ? 1 : 0),
    0,
  );
  const verdict = verdictFor(score, t);
  const shareUrl = src ? `${pageUrl}?src=${encodeURIComponent(src)}` : pageUrl;

  // src: the URL wins, otherwise fall back to what this session stored
  // earlier (TikTok's browser sometimes reloads without the query string).
  useEffect(() => {
    try {
      if (initialSrc) {
        sessionStorage.setItem(SRC_STORAGE_KEY, initialSrc);
      } else {
        const stored = sessionStorage.getItem(SRC_STORAGE_KEY);
        // Storage is only readable after hydration, so this one post-mount
        // update is the hydration-safe way to restore it.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (stored) setSrc(stored);
      }
    } catch {
      // Storage blocked (private mode, webview). The URL value still applies.
    }
  }, [initialSrc]);

  // Pageview, with src attached to every later event in this session.
  useEffect(() => {
    if (src) register({ src });
    const inAppBrowser = detectInAppBrowser(navigator.userAgent);
    capture("$pageview", {
      page: "citizenship-test",
      platform: detectPlatform(navigator.userAgent),
      ...(inAppBrowser ? { in_app_browser: inAppBrowser } : {}),
      ...(src ? { src } : {}),
    });
    // Only once per page load; src changes after mount are registered below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (src) register({ src });
  }, [src]);

  useEffect(() => {
    if (lead.status === "success") {
      capture("email_submit", { src, score, band: verdict.band });
      topRef.current?.scrollIntoView({ block: "start" });
    }
    // score/verdict are fixed by the time the form can be submitted.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lead.status]);

  function start() {
    capture("quiz_start", { src });
    setStage("quiz");
    setIndex(0);
  }

  function answer(optionIndex: number) {
    const next = answers.slice();
    next[index] = optionIndex;
    setAnswers(next);
    if (index + 1 < total) {
      setIndex(index + 1);
      return;
    }
    const finalScore = next.reduce<number>(
      (sum, a, i) => sum + (a === questions[i].correctIndex ? 1 : 0),
      0,
    );
    capture("quiz_complete", {
      src,
      score: finalScore,
      total,
      band: verdictFor(finalScore, t).band,
    });
    setStage("result");
  }

  async function share() {
    capture("share_click", { src, score });
    const text = t.score.shareText(score, total);
    try {
      if (navigator.share) {
        await navigator.share({ title: t.meta.title, text, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${shareUrl}`);
      setShareLabel(t.score.shareCopied);
      setTimeout(() => setShareLabel(t.score.share), 2000);
    } catch {
      // User dismissed the share sheet, or clipboard was blocked. Nothing to do.
    }
  }

  return (
    <main
      ref={topRef}
      className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-12 pt-8 scroll-mt-4"
    >
      {stage === "landing" && (
        <section className="flex flex-1 flex-col justify-center py-10">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-glow">
            Free practice quiz
          </p>
          <h1 className="font-display text-[2.6rem] font-bold leading-[1.05] sm:text-5xl">
            {t.landing.headline}
          </h1>
          <p className="mt-5 text-lg text-muted">{t.landing.subline}</p>
          <button
            type="button"
            onClick={start}
            className="mt-10 w-full rounded-2xl bg-action px-8 py-5 text-xl font-bold text-ink-dark shadow-[0_5px_0_0_var(--color-action-edge)] transition duration-75 hover:brightness-105 active:translate-y-[4px] active:brightness-90 active:shadow-[0_1px_0_0_var(--color-action-edge)]"
          >
            {t.landing.start}
          </button>
        </section>
      )}

      {stage === "quiz" && (
        <QuestionScreen
          question={questions[index]}
          index={index}
          total={total}
          onAnswer={answer}
        />
      )}

      {stage === "result" && (
        <section className="flex flex-col gap-8">
          {lead.status !== "success" && (
            <>
              <div className="rounded-3xl border border-hairline bg-raised/70 p-6 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-glow">
                  {t.score.eyebrow}
                </p>
                <p className="mt-2 font-display text-7xl font-bold leading-none">
                  {t.score.of(score, total)}
                </p>
                <p className="mt-4 text-lg text-muted">{verdict.text}</p>
                <button
                  type="button"
                  onClick={share}
                  className="mt-6 w-full rounded-2xl border border-hairline bg-raised px-6 py-3.5 font-semibold text-ink shadow-[0_3px_0_0_var(--color-raised-edge)] transition duration-75 hover:text-glow active:translate-y-[2px] active:shadow-[0_1px_0_0_var(--color-raised-edge)]"
                >
                  {shareLabel}
                </button>
              </div>
              <EmailGate
                src={src}
                score={score}
                action={submitLead}
                pending={pending}
                state={lead}
              />
            </>
          )}

          {lead.status === "success" && (
            <>
              <InAppBrowserNotice />
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-glow">
                  {t.score.eyebrow}
                </p>
                <p className="mt-2 font-display text-6xl font-bold leading-none">
                  {t.score.of(score, total)}
                </p>
                <button
                  type="button"
                  onClick={share}
                  className="mt-5 rounded-2xl border border-hairline bg-raised px-6 py-3 font-semibold text-ink shadow-[0_3px_0_0_var(--color-raised-edge)] transition duration-75 hover:text-glow active:translate-y-[2px] active:shadow-[0_1px_0_0_var(--color-raised-edge)]"
                >
                  {shareLabel}
                </button>
              </div>
              <AnswerReview questions={questions} answers={answers} />
              <AppBlock
                src={src}
                offerUrl={lead.offerUrl}
                offerCode={lead.offerCode}
              />
            </>
          )}
        </section>
      )}

      <p className="mt-12 text-center text-xs leading-relaxed text-muted">
        {t.footer.disclaimer}
        {stage === "result" && (
          <>
            {" "}
            <a href={shareUrl} className="underline hover:text-glow">
              {t.footer.restart}
            </a>
          </>
        )}
      </p>
    </main>
  );
}

function QuestionScreen({
  question,
  index,
  total,
  onAnswer,
}: {
  question: QuizQuestion;
  index: number;
  total: number;
  onAnswer: (optionIndex: number) => void;
}) {
  const letters = ["A", "B", "C", "D"];
  return (
    <section aria-live="polite">
      <div className="flex items-center justify-between text-sm text-muted">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-glow">
          {question.category}
        </span>
        <span aria-label={t.quiz.progressLabel(index + 1, total)}>
          {t.quiz.progress(index + 1, total)}
        </span>
      </div>
      <div
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-hairline"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={index + 1}
      >
        <div
          className="h-full rounded-full bg-time transition-[width]"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <h2 className="mt-8 font-display text-2xl font-bold leading-snug">
        {question.question.sv}
      </h2>
      <p className="mt-2 text-sm text-muted">{question.question.en}</p>

      <ul className="mt-6 flex flex-col gap-3">
        {question.options.map((option, i) => (
          <li key={`${question.id}-${i}`}>
            <button
              type="button"
              onClick={() => onAnswer(i)}
              className="flex w-full items-start gap-3 rounded-2xl border border-hairline bg-raised px-4 py-4 text-left shadow-[0_3px_0_0_var(--color-raised-edge)] transition duration-75 hover:brightness-125 active:translate-y-[2px] active:border-action active:shadow-[0_1px_0_0_var(--color-raised-edge)]"
            >
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-hairline text-xs font-bold text-ink">
                {letters[i]}
              </span>
              <span>
                <span className="block font-semibold text-ink">{option.sv}</span>
                <span className="block text-sm text-muted">{option.en}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EmailGate({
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
          className="mt-0.5 size-4 shrink-0 accent-[#FFC93C]"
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

function AnswerReview({
  questions,
  answers,
}: {
  questions: QuizQuestion[];
  answers: (number | null)[];
}) {
  return (
    <section>
      <h2 className="font-display text-2xl font-bold">{t.answers.title}</h2>
      <ol className="mt-4 flex flex-col gap-4">
        {questions.map((q, i) => {
          const chosen = answers[i];
          const correct = chosen === q.correctIndex;
          const chosenOption = chosen === null ? null : q.options[chosen];
          const correctOption = q.options[q.correctIndex];
          return (
            <li
              key={q.id}
              className={`rounded-2xl border p-4 ${
                correct
                  ? "border-time/40 bg-time/8"
                  : "border-miss/40 bg-miss/8"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold leading-snug">
                  <span className="text-muted">{i + 1}. </span>
                  {q.question.sv}
                </p>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    correct
                      ? "bg-time/20 text-time"
                      : "bg-miss/20 text-miss"
                  }`}
                >
                  {correct ? t.answers.correctBadge : t.answers.wrongBadge}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{q.question.en}</p>
              <dl className="mt-3 flex flex-col gap-2 text-sm">
                {!correct && chosenOption && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted">
                      {t.answers.yourAnswer}
                    </dt>
                    <dd className="text-miss">
                      {chosenOption.sv}
                      <span className="block text-xs text-muted">{chosenOption.en}</span>
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs uppercase tracking-wider text-muted">
                    {t.answers.correctAnswer}
                  </dt>
                  <dd className="text-time">
                    {correctOption.sv}
                    <span className="block text-xs text-muted">{correctOption.en}</span>
                  </dd>
                </div>
                {q.explanation.en && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted">
                      {t.answers.explanation}
                    </dt>
                    <dd className="text-ink/90">{q.explanation.en}</dd>
                  </div>
                )}
              </dl>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function AppBlock({
  src,
  offerUrl,
  offerCode,
}: {
  src: string | undefined;
  offerUrl: string;
  offerCode: string;
}) {
  return (
    <section className="rounded-3xl border border-glow/40 bg-glow/10 p-6">
      <h2 className="font-display text-2xl font-bold">{t.app.title}</h2>
      <p className="mt-2 leading-relaxed text-muted">{t.app.pitch}</p>
      <p className="mt-4 font-semibold text-ink">{t.app.offer}</p>
      <a
        href={offerUrl}
        onClick={() => capture("appstore_click", { src, location: "quiz_redeem", kind: "redeem" })}
        className="mt-4 block w-full rounded-2xl bg-action px-8 py-4 text-center text-lg font-bold text-ink-dark shadow-[0_5px_0_0_var(--color-action-edge)] transition duration-75 hover:brightness-105 active:translate-y-[4px] active:brightness-90 active:shadow-[0_1px_0_0_var(--color-action-edge)]"
      >
        {t.app.redeem}
      </a>
      <p className="mt-3 text-center text-sm text-muted">
        {t.app.codeLabel}:{" "}
        <code className="rounded bg-base/60 px-1.5 py-0.5 font-mono text-ink">
          {offerCode}
        </code>
      </p>
      <p className="mt-4 text-center text-sm">
        <a
          href={APP_STORE_URL}
          onClick={() => capture("appstore_click", { src, location: "quiz_appstore", kind: "store" })}
          className="underline text-muted hover:text-glow"
        >
          {t.app.appStore}
        </a>
      </p>
      <p className="mt-3 text-center text-xs text-muted">{t.app.emailNote}</p>
    </section>
  );
}
