import type { QuizQuestion } from "@/lib/civics";
import { STRINGS } from "./strings";

const t = STRINGS.en;

export default function AnswerReview({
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
