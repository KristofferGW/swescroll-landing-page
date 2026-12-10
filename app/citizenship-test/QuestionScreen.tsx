import type { QuizQuestion } from "@/lib/civics";
import { STRINGS } from "./strings";

const t = STRINGS.en;

export default function QuestionScreen({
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
        aria-label={t.quiz.progressLabel(index + 1, total)}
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
