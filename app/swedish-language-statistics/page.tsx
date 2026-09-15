import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/config";
import {
  ARTICLES,
  articleDescription,
  articleImage,
  buildArticleMetadata,
} from "@/lib/articles";
import AppStoreButton from "@/components/AppStoreButton";
import Footer from "@/components/Footer";
import InAppBrowserNotice from "@/components/InAppBrowserNotice";
import ArticleAnalytics from "../learn-swedish-fast/ArticleAnalytics";
import {
  LAST_VERIFIED,
  SECTIONS,
  allStats,
  keyTakeaways,
  sourceList,
  type Stat,
} from "./stats";

const article = ARTICLES["swedish-language-statistics"];

export const metadata: Metadata = buildArticleMetadata(article);

const PAGE_URL = `${SITE_URL}/${article.slug}`;

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** One statistic: the figure, the sentence, and where it came from. */
function StatItem({ stat }: { stat: Stat }) {
  return (
    <li
      id={stat.id}
      className="scroll-mt-24 rounded-xl border border-navy-700 bg-navy-800/40 p-4"
    >
      <p className="!mt-0 text-ink">
        <strong className="font-display text-lg text-accent">
          {stat.figure}
        </strong>{" "}
        {stat.text}
      </p>
      <p className="!mt-2 text-xs text-muted">
        Source:{" "}
        <a
          href={stat.source.url}
          className="underline decoration-navy-700 underline-offset-2 hover:text-accent"
          target="_blank"
          rel="noopener"
        >
          {stat.source.publisher}
          {stat.source.title ? `, ${stat.source.title}` : ""}
        </a>{" "}
        ({stat.source.date})
        {stat.note ? <> · {stat.note}</> : null}
      </p>
    </li>
  );
}

export default function SwedishLanguageStatisticsPage() {
  const stats = allStats();
  const takeaways = keyTakeaways();
  const sources = sourceList();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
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
        "Swedish language",
        "Language learning",
        "Swedish for immigrants (SFI)",
        "Immigration to Sweden",
      ],
      citation: sources.map((s) => s.url),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SECTIONS.map((section) => ({
        "@type": "Question",
        name: section.question,
        acceptedAnswer: { "@type": "Answer", text: section.answer },
      })),
    },
  ];

  return (
    <>
      <ArticleAnalytics page="swedish-language-statistics" />
      <InAppBrowserNotice />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <Link href="/" className="text-sm text-muted hover:text-accent">
          ← swescroll.com
        </Link>
        <h1 className="mt-6 font-display text-4xl font-black leading-tight md:text-5xl">
          Swedish Language Statistics 2026
        </h1>
        <p className="mt-4 text-lg text-muted">
          {stats.length} statistics on who speaks Swedish, who is learning it,
          how SFI performs, who moves to Sweden and how much Swedish the job
          market demands. Every figure links to the body that produced it.
        </p>
        <p className="mt-3 text-sm text-muted">
          Published {formatDate(article.publishedTime)} · Sources last verified{" "}
          {formatDate(LAST_VERIFIED)} · {sources.length} primary sources
        </p>

        <article className="leading-relaxed text-muted [&_h2]:mt-14 [&_h2]:scroll-mt-24 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:text-ink [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink [&_p]:mt-4 [&_strong]:text-ink">
          <section
            aria-labelledby="key-takeaways"
            className="mt-10 rounded-2xl border border-accent/40 bg-navy-800/60 p-6"
          >
            <h2
              id="key-takeaways"
              className="!mt-0 !text-2xl"
            >
              Key takeaways
            </h2>
            <ul className="mt-4 space-y-3">
              {takeaways.map((stat) => (
                <li key={stat.id} className="flex gap-3">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>
                    <a href={`#${stat.id}`} className="text-ink hover:text-accent">
                      <strong className="text-accent">{stat.figure}</strong>{" "}
                      {stat.text}
                    </a>{" "}
                    <span className="text-xs">({stat.source.publisher})</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <nav aria-label="Contents" className="mt-10">
            <p className="!mt-0 font-display text-sm font-bold uppercase tracking-wider text-ink">
              On this page
            </p>
            <ol className="mt-3 list-decimal space-y-1 pl-6 text-sm">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="hover:text-accent">
                    {section.question}
                  </a>
                </li>
              ))}
              <li>
                <a href="#how-to-cite" className="hover:text-accent">
                  How to cite this page
                </a>
              </li>
              <li>
                <a href="#methodology" className="hover:text-accent">
                  Methodology
                </a>
              </li>
              <li>
                <a href="#sources" className="hover:text-accent">
                  All sources
                </a>
              </li>
            </ol>
          </nav>

          {SECTIONS.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2 id={section.id}>{section.question}</h2>
              <p>{section.answer}</p>
              {section.context ? <p>{section.context}</p> : null}
              <ul className="mt-6 space-y-3">
                {section.stats.map((stat) => (
                  <StatItem key={stat.id} stat={stat} />
                ))}
              </ul>
            </section>
          ))}

          <h2 id="how-to-cite">How to cite this page</h2>
          <p>
            Everything here is free to quote. Link to the primary source for the
            number, and to this page if you used our compilation. A ready-made
            reference:
          </p>
          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-navy-700 bg-navy-900 p-4 text-sm text-ink">
            {`Swescroll (${article.publishedTime.slice(0, 4)}). Swedish Language Statistics ${article.publishedTime.slice(0, 4)}. ${PAGE_URL} (accessed ${formatDate(LAST_VERIFIED)}).`}
          </pre>
          <p>
            Each statistic has its own anchor: click a figure in the key
            takeaways, or use the link icon in your browser&apos;s address bar
            after clicking a statistic, to link straight to it.
          </p>

          <h2 id="methodology">Methodology</h2>
          <p>
            <strong>Primary sources only.</strong> Every number on this page is
            traced back to the organisation that produced it: a statistics
            agency, a government body, a company&apos;s own report or filing,
            or the research institute that ran the study. We do not cite other
            statistics roundups, encyclopedias or news articles quoting someone
            else.
          </p>
          <p>
            <strong>Verified, not copied.</strong> For each figure we opened the
            source URL and confirmed the number appears on that page, on{" "}
            {formatDate(LAST_VERIFIED)}. Figures are quoted as the source states
            them, with the source&apos;s own rounding and reference year.
          </p>
          <p>
            <strong>Kept current.</strong> The page is reviewed when the major
            annual releases land: Statistics Sweden&apos;s population figures,
            Skolverket&apos;s SFI statistics, Internetstiftelsen&apos;s{" "}
            <em>Svenskarna och internet</em>, the Duolingo Language Report and
            the EF English Proficiency Index. The &quot;last verified&quot; date
            at the top changes when it is.
          </p>
          <p>
            Found an error, or a newer primary figure? Email{" "}
            <a href="mailto:info@tinywave.io" className="text-ink hover:text-accent">
              info@tinywave.io
            </a>{" "}
            and we will fix it and credit you.
          </p>

          <h2 id="sources">All sources</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm">
            {sources.map((source) => (
              <li key={source.url}>
                {source.publisher}
                {source.title ? `, ${source.title}` : ""} ({source.date}).{" "}
                <a
                  href={source.url}
                  className="break-all text-ink underline decoration-navy-700 underline-offset-2 hover:text-accent"
                  target="_blank"
                  rel="noopener"
                >
                  {source.url}
                </a>
              </li>
            ))}
          </ol>

          <h2>About Swescroll</h2>
          <p>
            Swescroll is an iPhone app that locks the apps you choose — TikTok,
            Instagram, whatever eats your time — behind Swedish flashcards.
            Every correct card earns app time, across 8,400+ words from A1 to
            C2. We built this page because we kept needing these numbers
            ourselves and could not find them in one verified place.
          </p>
          <p className="!mt-8">
            <AppStoreButton variant="secondary" location="stats_closing">
              Get Swescroll on the App Store →
            </AppStoreButton>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
