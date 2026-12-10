"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { capture, register } from "@/components/Analytics";
import InAppBrowserNotice from "@/components/InAppBrowserNotice";
import type { QuizQuestion } from "@/lib/civics";
import { detectInAppBrowser, detectPlatform } from "@/lib/platform";
import { submitQuizLead, type LeadState } from "./actions";
import AnswerReview from "./AnswerReview";
import AppBlock from "./AppBlock";
import EmailGate from "./EmailGate";
import QuestionScreen from "./QuestionScreen";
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
              <AppBlock src={src} offer={lead.offer} />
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
