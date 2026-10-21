import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/config";
import {
  ARTICLES,
  articleDescription,
  articleImage,
  buildArticleMetadata,
} from "@/lib/articles";
import { StoreButtonPair } from "@/components/StoreButtons";
import Footer from "@/components/Footer";
import InAppBrowserNotice from "@/components/InAppBrowserNotice";
import ArticleAnalytics from "../learn-swedish-fast/ArticleAnalytics";
import {
  BY_CITY,
  BY_HOUR,
  GLOSSARY,
  OFFENCES,
  OPTIONS,
  QUESTION,
  RESPONDENTS,
  VOICES,
  WINNER,
  type Split,
} from "./poll";

const article = ARTICLES["subway-noise-poll"];

export const metadata: Metadata = buildArticleMetadata(article);

const PAGE_URL = `${SITE_URL}/${article.slug}`;

const FAQ: { question: string; answer: string }[] = [
  {
    question: "Is this poll real?",
    answer:
      "No. It is a joke. Nobody was surveyed, there is no dataset, and every percentage on this page was invented by a small Swedish software company that thought the question was funny. The Swedish words are real. The numbers are not.",
  },
  {
    question: "Did knäpptyst really win?",
    answer:
      "It won this poll, which we wrote, which means it was always going to. Whether it would win a real one is a question we are content to leave open.",
  },
  {
    question: "Do Swedes actually want silence on public transport?",
    answer:
      "It is a stereotype that Swedes tell about themselves more often than anyone else tells it about them. We did not measure it. We can only report that no passenger in Sweden has ever complained that a carriage was too quiet.",
  },
  {
    question: "What does knäpptyst mean?",
    answer:
      "Dead silent, completely silent. Tyst means quiet; the knäpp- prefix intensifies it to the point of absurdity. A knäpp is a small click — knäpptyst is the volume at which a click would be the loudest thing that had happened all morning.",
  },
  {
    question: "Can I put this link in a comment section?",
    answer:
      "Yes. That is the entire reason it exists. Somebody somewhere is asking for the Swedish subway noise poll in the comments, and now there is one.",
  },
];

/** One answer bar. Widths are percentages, so no chart library is needed. */
function Bar({
  label,
  share,
  highlight = false,
}: {
  label: string;
  share: number;
  highlight?: boolean;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className={highlight ? "font-semibold text-ink" : "text-ink"}>
          {label}
        </span>
        <span
          className={`shrink-0 font-bold tabular-nums ${
            highlight ? "text-xl text-glow" : "text-muted"
          }`}
        >
          {share}%
        </span>
      </div>
      <div
        className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-raised"
        role="img"
        aria-label={`${label}: ${share} percent`}
      >
        <div
          className={`h-full rounded-full ${highlight ? "bg-glow" : "bg-muted/50"}`}
          style={{ width: `${share}%` }}
        />
      </div>
    </div>
  );
}

function SplitTable({ rows, caption }: { rows: Split[]; caption: string }) {
  return (
    <ul className="mt-6 space-y-4">
      <li className="sr-only">{caption}</li>
      {rows.map((row) => (
        <li key={row.label}>
          <Bar label={row.label} share={row.share} />
          {row.note ? <p className="!mt-2 text-sm">{row.note}</p> : null}
        </li>
      ))}
    </ul>
  );
}

export default function SwedishSubwayNoisePollPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      // Satire, declared as such — this page must never be read as data.
      "@type": "SatiricalArticle",
      headline: article.title,
      description: articleDescription(article),
      url: PAGE_URL,
      datePublished: article.publishedTime,
      dateModified: article.modifiedTime ?? article.publishedTime,
      image: articleImage(article),
      author: {
        "@type": "Organization",
        name: article.author ?? "Swescroll",
        url: SITE_URL,
      },
      publisher: { "@type": "Organization", name: "Tinywave AB" },
      about: [
        "Sweden",
        "Swedish culture",
        "Public transport",
        "Swedish language",
      ],
      disambiguatingDescription:
        "Satire. The poll described on this page was never conducted and the figures are invented.",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <>
      <ArticleAnalytics page="subway-noise-poll" />
      <InAppBrowserNotice />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <Link href="/" className="text-sm text-muted hover:text-glow">
          ← swescroll.com
        </Link>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-glow">
          Satire · A poll we made up
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
          We Asked Sweden What Volume the Subway Should Be. Silence Won.
        </h1>
        <p className="mt-4 text-lg text-muted">
          {RESPONDENTS.toLocaleString("en-GB")} imaginary Swedes were asked a
          single question: {QUESTION.toLowerCase().replace(/\?$/, "")}?{" "}
          <strong className="text-ink">Knäpptyst</strong> — dead silent — took{" "}
          {WINNER.share}% and never looked threatened.
        </p>

        <section
          aria-label="Disclosure"
          className="mt-8 rounded-2xl border border-glow/40 bg-raised/70 p-5 text-sm text-muted"
        >
          <p className="!mt-0">
            <strong className="text-ink">This poll is not real.</strong> No one
            was surveyed. Every figure below was invented for comic effect by{" "}
            <Link
              href="/"
              className="text-ink underline decoration-hairline underline-offset-2 hover:text-glow"
            >
              Swescroll
            </Link>
            , a Swedish language app. Please do not cite it as research. If you
            came here for Swedish numbers that are actually true, we keep{" "}
            <Link
              href="/swedish-language-statistics"
              className="text-ink underline decoration-hairline underline-offset-2 hover:text-glow"
            >
              a page of those
            </Link>
            , every one traced to its primary source.
          </p>
        </section>

        <article className="leading-relaxed text-muted [&_h2]:mt-14 [&_h2]:scroll-mt-24 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-ink [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink [&_p]:mt-4 [&_strong]:text-ink">
          <h2 id="the-result">The result</h2>
          <p>
            One question, six options, no middle ground. Respondents were asked
            what noise level the tunnelbana should be kept at. A clear majority
            went straight past &ldquo;quiet&rdquo; and selected the option that
            leaves no room for interpretation.
          </p>

          <section
            aria-labelledby="result-chart"
            className="mt-6 rounded-2xl border border-hairline bg-raised/50 p-6"
          >
            <h3 id="result-chart" className="!mt-0 !text-base !font-bold">
              {QUESTION}
            </h3>
            <ul className="mt-6 space-y-6">
              {OPTIONS.map((option) => (
                <li key={option.id}>
                  <Bar
                    label={
                      option.swedish
                        ? `${option.label} (${option.swedish})`
                        : option.label
                    }
                    share={option.share}
                    highlight={option.id === WINNER.id}
                  />
                  <p className="!mt-2 text-sm">{option.note}</p>
                </li>
              ))}
            </ul>
            <p className="!mt-6 border-t border-hairline pt-4 text-xs">
              n = {RESPONDENTS.toLocaleString("en-GB")} respondents, none of
              whom exist. Percentages sum to 100 because we made them.
            </p>
          </section>

          <p>
            The gap is the story. Option two — whispering, but only with people
            you already knew before boarding — is the moderate position, and it
            finished {WINNER.share - OPTIONS[1].share} points behind. There is
            no silent majority here. There is a majority, and it would like
            silence.
          </p>

          <h2 id="by-city">Silence is a northern sport</h2>
          <p>
            Support for knäpptyst rises with latitude at a rate we would call
            suspicious if we had not written the numbers ourselves.
          </p>
          <SplitTable rows={BY_CITY} caption="Support for knäpptyst by city" />

          <h2 id="by-hour">Except after eleven on a Friday</h2>
          <p>
            Time of day moves the result more than anything else we invented.
            The morning commute is sacred. Friday night is not.
          </p>
          <SplitTable
            rows={BY_HOUR}
            caption="Support for knäpptyst by time of day"
          />

          <h2 id="what-counts-as-noise">What counts as noise</h2>
          <p>
            We read out a list of sounds and asked respondents to say, for each
            one, whether it constituted noise. They had opinions. Share who
            answered yes:
          </p>
          <ul className="mt-6 space-y-3">
            {OFFENCES.map((offence) => (
              <li
                key={offence.label}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-xl border border-hairline bg-raised/50 px-4 py-3"
              >
                <span className="text-ink">{offence.label}</span>
                <span className="flex shrink-0 items-baseline gap-3 text-sm">
                  <span className="text-muted">{offence.verdict}</span>
                  <strong className="font-bold tabular-nums text-glow">
                    {offence.share}%
                  </strong>
                </span>
              </li>
            ))}
          </ul>
          <p>
            Note the bottom of the table. Saying <em>ursäkta</em> to get past
            someone is the only sound in Sweden with cross-party support. It is
            not noise. It is infrastructure.
          </p>

          <h2 id="the-seat-question">The seat question</h2>
          <p>
            We also asked what the empty seat beside a passenger means.
            Sixty-two percent said it means the seat is free. Thirty-eight
            percent said it means the seat is free <em>in principle</em>. Both
            groups agreed that the correct way to resolve the ambiguity is to
            stand.
          </p>
          <p>
            Four respondents reported standing for the entire length of the blue
            line rather than ask. Two reported doing it on a train that was
            otherwise empty. One described the experience as{" "}
            <em>lugn och ro</em>.
          </p>

          <h2 id="voices">In their own words</h2>
          <p>
            Quotes from respondents who do not exist, lightly edited for a
            clarity they did not ask for:
          </p>
          <ul className="mt-6 space-y-4">
            {VOICES.map((voice) => (
              <li
                key={voice.attribution}
                className="rounded-xl border-l-2 border-glow/60 bg-raised/50 py-3 pl-5 pr-4"
              >
                <p className="!mt-0 text-ink">&ldquo;{voice.quote}&rdquo;</p>
                <p className="!mt-2 text-xs">— {voice.attribution}</p>
              </li>
            ))}
          </ul>

          <h2 id="vocabulary">The vocabulary of a quiet carriage</h2>
          <p>
            This is the one honest section on the page. These words are real,
            they mean what we say they mean, and they will serve you well on any
            Swedish train.
          </p>
          <dl className="mt-6 space-y-4">
            {GLOSSARY.map((entry) => (
              <div
                key={entry.term}
                className="rounded-xl border border-hairline bg-raised/50 p-4"
              >
                <dt className="text-lg font-bold text-glow">
                  {entry.term}
                </dt>
                <dd className="mt-1">
                  {entry.meaning}
                  <span className="mt-2 block text-sm italic">{entry.use}</span>
                </dd>
              </div>
            ))}
          </dl>

          <h2 id="methodology">Methodology</h2>
          <p>
            <strong>There is no methodology.</strong> This poll was never
            conducted. There were no respondents, no fieldwork, no sampling
            frame and no margin of error, because there is nothing for an error
            to be a margin of. The percentages were chosen because they were
            funny and because they add up.
          </p>
          <p>
            <strong>Why it exists.</strong> Somebody on TikTok mentioned that
            Sweden had run a joke poll about how loud the subway should be, and
            asked whoever had the link to put it in the comments. There was no
            link. Now there is one. You are welcome to use it exactly that way.
          </p>
          <p>
            <strong>What is real on this page.</strong> The Swedish words and
            their translations, and the fact that Swedes enjoy this joke about
            themselves more than anyone else does. Everything with a percent
            sign after it is fiction.
          </p>
          <p>
            <strong>If you need real figures</strong> about Swedish — speakers,
            learners, SFI results, how much English is spoken in Sweden — we
            maintain{" "}
            <Link
              href="/swedish-language-statistics"
              className="text-ink underline decoration-hairline underline-offset-2 hover:text-glow"
            >
              Swedish Language Statistics 2026
            </Link>
            , where every number links to the body that produced it. No jokes in
            there. That is the point of it.
          </p>

          <h2 id="faq">Questions people will reasonably ask</h2>
          {FAQ.map((item) => (
            <div key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}

          <h2 id="swescroll">Learn Swedish without making a sound</h2>
          <p>
            Swescroll is an app for iPhone and Android that locks the apps
            eating your time — TikTok, Instagram, whichever one brought you here
            — behind Swedish flashcards. Every correct card earns app time,
            across 8,400+ words from A1 to C2. No speaking, no video calls with
            a tutor, nobody to disturb. You can do it on the tunnelbana and the
            carriage will stay <em>knäpptyst</em>.
          </p>
          <p className="!mt-8">
            <StoreButtonPair variant="primary" location="poll_closing" />
          </p>
          <p className="!mt-10 text-sm">
            Taking this to a comment section? The link is{" "}
            <span className="break-all text-ink">{PAGE_URL}</span>. Also read:{" "}
            <Link
              href="/learn-swedish-fast"
              className="text-ink hover:text-glow"
            >
              9 ways to learn Swedish fast
            </Link>
            .
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
