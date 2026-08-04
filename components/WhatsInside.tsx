import Image from "next/image";

const FEATURES = [
  {
    title: "8,424 words, A1 to C2",
    body: "The full CEFR range, ordered most-useful-first. You learn the words Swedes actually use, in the order you'll actually need them.",
  },
  {
    title: "A sentence for every word",
    body: "Every single word comes with an example sentence, so you learn how it behaves — not just what it translates to.",
  },
  {
    title: "Five ways to answer",
    body: "Multiple choice, typed answers, fill-in-the-blank, reverse cards, listening exercises. The format changes; the habit doesn't.",
  },
  {
    title: "Spaced repetition",
    body: "Words return just before you'd forget them. No decks to manage, no scheduling to think about.",
  },
  {
    title: "Real Swedish audio",
    body: "Recorded neural pronunciation for words and sentences — not robotic system text-to-speech.",
  },
];

export default function WhatsInside() {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-6 py-20"
      aria-labelledby="inside-heading"
    >
      <h2
        id="inside-heading"
        className="font-display text-3xl font-extrabold md:text-5xl"
      >
        8,400+ words. A1 to C2.
      </h2>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-3xl border border-navy-700 bg-navy-900/50 p-7"
          >
            <h3 className="font-display text-xl font-extrabold">{f.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
          </div>
        ))}
        <div className="rounded-3xl border border-accent/30 bg-accent/5 p-7">
          <h3 className="font-display text-xl font-extrabold text-accent">
            Aiming for citizenship?
          </h3>
          <p className="mt-2 leading-relaxed text-muted">
            284 civics questions for the Swedish citizenship test — history,
            democracy, law, traditions — woven into your sessions, with English
            one tap away.
          </p>
        </div>
      </div>

      <div className="mt-12 grid items-center gap-10 rounded-3xl border border-navy-700 bg-navy-900/50 p-8 md:grid-cols-[1fr_260px] md:p-12">
        <div>
          <h3 className="font-display text-2xl font-extrabold md:text-3xl">
            The citizenship track
          </h3>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Preparing for medborgarskapsprovet? Turn scroll time into study
            time for the test — civics questions mixed in with your vocabulary,
            so the deadline works for you instead of against you.
          </p>
          <p className="mt-4 text-sm text-muted">
            Built around the official study material. Not affiliated with or
            endorsed by any authority.
          </p>
        </div>
        <div className="mx-auto w-full max-w-[240px]">
          <Image
            src="/screenshots/8citizenship.PNG"
            alt="A Swescroll civics question in Swedish with English translation: what is Sweden's northernmost point, with four answer options."
            width={1170}
            height={2532}
            sizes="240px"
            className="rounded-[2rem] border border-navy-700 shadow-2xl shadow-black/50"
          />
        </div>
      </div>
    </section>
  );
}
