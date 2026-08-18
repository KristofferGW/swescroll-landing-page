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
      <h2 id="how-heading" className="font-display text-3xl font-extrabold md:text-5xl">
        1 flashcard = 30 seconds.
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
              className="rounded-3xl border border-navy-700 bg-navy-900/50 p-7"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-2xl font-black text-accent">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-extrabold">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">
                    {step.body(lockedApp)}
                  </p>
                </div>
              </div>
            </li>
          ))}
          <li className="rounded-3xl border border-accent/30 bg-accent/5 p-7">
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
            className="rounded-[2.2rem] border border-navy-700 shadow-2xl shadow-black/50"
          />
        </div>
      </div>
    </section>
  );
}
