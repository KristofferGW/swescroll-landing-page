/**
 * Every UI string on /citizenship-test lives here so the page can be
 * translated later (add `es`, `fr` keys and pick by locale). Questions,
 * answers and explanations come from the CSV and are never translated here.
 */
export const STRINGS = {
  en: {
    meta: {
      title: "Could you pass the Swedish citizenship test?",
      description:
        "10 random questions from the Swedish civics test. Takes about 2 minutes. See your score, then unlock the right answers.",
    },
    landing: {
      headline: "Could you pass the Swedish citizenship test?",
      subline: "10 questions. Takes about 2 minutes.",
      start: "Start",
    },
    quiz: {
      progress: (current: number, total: number) => `${current}/${total}`,
      progressLabel: (current: number, total: number) =>
        `Question ${current} of ${total}`,
    },
    score: {
      eyebrow: "Your score",
      of: (score: number, total: number) => `${score}/${total}`,
      // Verdict by score band. Bands are inclusive and must cover 0..10.
      verdicts: [
        { max: 3, band: "low", text: "Not yet. But now you know what to study." },
        { max: 6, band: "mid", text: "Halfway there. A few more evenings and this is yours." },
        { max: 8, band: "high", text: "Close. You know Sweden better than most." },
        { max: 10, band: "top", text: "Pass-worthy. Are you sure you're not already Swedish?" },
      ],
      share: "Share your score",
      shareCopied: "Link copied",
      shareText: (score: number, total: number) =>
        `I scored ${score}/${total} on the Swedish citizenship practice test. Can you beat me?`,
    },
    gate: {
      title: "See which ones you got wrong, with the right answers.",
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      consent:
        "Send me the answers and a few emails about learning Swedish with Swescroll. I can unsubscribe any time.",
      privacy: "Privacy policy",
      submit: "Show my answers",
      submitting: "Unlocking…",
      errors: {
        invalid: "That doesn't look like an email address. Check it and try again.",
        consent: "Tick the box so we know you actually want the email.",
        error: "Something went wrong on our end. Try again in a minute.",
      },
    },
    answers: {
      title: "Your answers",
      yourAnswer: "Your answer",
      correctAnswer: "Correct answer",
      explanation: "Why",
      correctBadge: "Correct",
      wrongBadge: "Wrong",
    },
    app: {
      title: "Keep learning Swedish",
      pitch:
        "Swescroll locks TikTok and Instagram behind Swedish flashcards, so every scroll earns you a little more Swedish.",
      offer: "Your reward: an extended free trial, unlocked with this link.",
      redeem: "Claim your extended free trial",
      codeLabel: "Offer code",
      download: "Download on the App Store",
      appStore: "Or download on the App Store",
      emailNote: "We've also emailed you the link.",
    },
    footer: {
      disclaimer:
        "This is an unofficial practice quiz and is not affiliated with the Swedish authorities.",
      restart: "Play again",
    },
  },
} as const;

export type Locale = keyof typeof STRINGS;
export type Strings = (typeof STRINGS)["en"];

export function verdictFor(score: number, strings: Strings) {
  return (
    strings.score.verdicts.find((v) => score <= v.max) ??
    strings.score.verdicts[strings.score.verdicts.length - 1]
  );
}
