const POINTS = [
  {
    title: "Screen Time data never leaves your phone",
    body: "The app-locking runs on Apple's Family Controls framework, and everything it knows about your app use stays on the device.",
  },
  {
    title: "No account. No sign-up.",
    body: "No email required to use the app. Download it, pick your apps, start. There's nothing to register and nothing to leak.",
  },
  {
    title: "Anonymous usage statistics only",
    body: "The only thing the app reports is anonymous usage statistics — enough to make it better, nothing that identifies you.",
  },
];

export default function PrivacySection() {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-6 py-20"
      aria-labelledby="privacy-heading"
    >
      <h2
        id="privacy-heading"
        className="font-display text-3xl font-extrabold md:text-5xl"
      >
        Your scrolling is your business.
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {POINTS.map((p) => (
          <div
            key={p.title}
            className="rounded-3xl border border-navy-700 bg-navy-900/50 p-7"
          >
            <h3 className="font-display text-xl font-extrabold">{p.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
