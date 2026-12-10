import "server-only";
import data from "./civics-data.json";

/**
 * One row of data/civics.csv, copied verbatim by scripts/build-civics.mjs.
 * `sv` is the original language; `en` is the CSV's own translation column.
 */
export type CivicsQuestion = {
  id: number;
  category: string;
  sv: { question: string; correct: string; wrong: string[]; explanation: string };
  en: { question: string; correct: string; wrong: string[]; explanation: string };
};

/** What the quiz client receives: options already shuffled, one flagged correct. */
export type QuizQuestion = {
  id: number;
  category: string;
  question: { sv: string; en: string };
  options: { sv: string; en: string }[];
  correctIndex: number;
  explanation: { sv: string; en: string };
};

export const ALL_QUESTIONS = data as CivicsQuestion[];

export const QUIZ_LENGTH = 10;

function shuffle<T>(items: T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Picks `count` distinct random questions and shuffles each one's options. */
export function pickQuizQuestions(count = QUIZ_LENGTH): QuizQuestion[] {
  return shuffle(ALL_QUESTIONS)
    .slice(0, count)
    .map((q) => {
      const options = shuffle([
        { sv: q.sv.correct, en: q.en.correct, correct: true },
        ...q.sv.wrong.map((sv, i) => ({ sv, en: q.en.wrong[i], correct: false })),
      ]);
      return {
        id: q.id,
        category: q.category,
        question: { sv: q.sv.question, en: q.en.question },
        options: options.map(({ sv, en }) => ({ sv, en })),
        correctIndex: options.findIndex((o) => o.correct),
        explanation: { sv: q.sv.explanation, en: q.en.explanation },
      };
    });
}
