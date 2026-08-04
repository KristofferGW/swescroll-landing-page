export default function WhyItSticks() {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-6 py-20"
      aria-labelledby="why-heading"
    >
      <div className="rounded-3xl border border-navy-700 bg-navy-900/50 p-8 md:p-14">
        <h2
          id="why-heading"
          className="font-display text-3xl font-extrabold md:text-5xl"
        >
          Same 3 hours. New language.
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted">
            <p>
              You moved to Sweden for someone. Or you&apos;re about to. And
              somewhere between the family dinners you can&apos;t follow and the
              Swedes who switch to English the second you hesitate, the language
              keeps not happening.
            </p>
            <p className="text-ink">
              Meanwhile, your evenings disappear into scrolling.
            </p>
          </div>
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted">
            <p>
              Courses end. Streaks break. But the scroll urge shows up every
              single day — Swescroll turns it into the most reliable study
              reminder ever invented. Every time you reach for a locked app,
              Swedish is standing at the door.
            </p>
            <p className="text-ink">
              An hour of Swedish a day, out of time you already spend. You
              don&apos;t give up phone time; a slice of it starts paying for the
              rest.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
