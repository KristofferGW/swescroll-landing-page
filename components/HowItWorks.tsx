import Image from "next/image";
import { DEFAULT_LOCKED_APP } from "@/lib/sources";

const STEPS = [
  {
    title: "Lock the apps that eat your time",
    body: (lockedApp: string) =>
      `${lockedApp}, Instagram, whatever you choose. Enforced by Apple's Screen Time framework — not willpower.`,
  },
  {
    title: "Answer cards to earn time",
    body: () =>
      "One correct card earns 30 seconds inside your locked apps. The rate is yours to change. Time only counts down while you're actually scrolling.",
  },
  {
    title: "Run out, and the lock returns",
    body: () =>
      "Automatically. No grace period, no negotiating with yourself. Reach for the app again and Swedish is standing at the door.",
  },
];

export default function HowItWorks({
  lockedApp = DEFAULT_LOCKED_APP,
}: {
  lockedApp?: string;
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20" aria-labelledby="how-heading">
      {/* Earned time is mint wherever it shows, the way it is in the app. */}
      <h2 id="how-heading" className="font-display text-3xl font-bold md:text-5xl">
        1 flashcard = <span className="text-time">30 seconds</span>.
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Answer right, earn scroll time. Run out, and the lock returns —
        automatically.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_300px] md:gap-16">
        <ol className="flex flex-col gap-6">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="rounded-3xl border border-hairline bg-raised/60 p-7"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-2xl font-bold text-glow">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">
                    {step.body(lockedApp)}
                  </p>
                </div>
              </div>
            </li>
          ))}
          {/* A poster: one flat colour, the way a card is in the app. */}
          <li className="rounded-3xl bg-granskog p-7">
            <p className="leading-relaxed text-ink">
              You can bank at most 60 minutes. Adding an app to the blocklist is
              instant — removing one takes 24 hours. That asymmetry is
              deliberate. Impulses don&apos;t get to win.
            </p>
          </li>
        </ol>
        <div className="mx-auto w-full max-w-[280px] md:max-w-none">
          <Image
            src="/screenshots/2flashcardminute.PNG"
            alt="A Swescroll study session: the word 'inrikesminister' answered correctly, earning 30 seconds of app time."
            width={1170}
            height={2532}
            sizes="(max-width: 768px) 280px, 300px"
            className="rounded-[2.2rem] border border-hairline shadow-2xl shadow-black/50"
          />
        </div>
      </div>
    </section>
  );
}
