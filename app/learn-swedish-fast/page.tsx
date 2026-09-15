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
import ArticleAnalytics from "./ArticleAnalytics";

const article = ARTICLES["learn-swedish-fast"];

export const metadata: Metadata = buildArticleMetadata(article);

const faq = [
  {
    q: "How long does it take to learn Swedish?",
    a: "The US Foreign Service Institute puts Swedish in its easiest category for English speakers, at 552 to 690 class hours. That is where the “learn Swedish in 3 months” claim gets its honest ceiling: at 90 focused minutes a day you log about 135 hours in three months, which lands a motivated learner at comfortable A2 to functional B1 — real conversations, not fluency. Fluency takes longer for everyone.",
  },
  {
    q: "Is Swedish hard to learn for English speakers?",
    a: "No — it is one of the easiest languages for English speakers. Verbs never change by person, the vocabulary is full of cognates, and sentence structure is close to English. The three genuine difficulties are word gender (en vs ett), verb-second word order, and listening speed. If you attack those three directly, the rest is unusually fast.",
  },
  {
    q: "Can I learn Swedish with Duolingo alone?",
    a: "You can start with it, but you cannot finish with it. Duolingo builds recognition, not production: it never forces you to hold a conversation, follow native-speed audio, or produce V2 word order under pressure. Use it as one input among several, and make sure listening (Klartext, SVT) and speaking (30 minutes a week minimum) are in the mix from the first month.",
  },
  {
    q: "Do I even need Swedish if everyone speaks English?",
    a: "For surviving as a tourist, no. For living in Sweden, yes. Jobs outside tech and academia often require it, SFI and citizenship paths assume it, and social life in Swedish — the second half of every dinner party — is closed to you without it. Swedes switch to English to be polite, not because they prefer it.",
  },
];

const frames = [
  ["Jag skulle vilja ha en kaffe.", "I would like a coffee."],
  ["Var ligger stationen?", "Where is the station?"],
  ["Hur mycket kostar den?", "How much does it cost?"],
  ["Jag kommer från England.", "I come from England."],
  ["Jag har bott här i två månader.", "I have lived here for two months."],
  ["Kan du säga det en gång till?", "Can you say that one more time?"],
  ["Jag förstår inte riktigt.", "I don't quite understand."],
  ["Vad betyder det här ordet?", "What does this word mean?"],
  ["Jag tycker om att laga mat.", "I like to cook."],
  ["Ska vi ta en fika imorgon?", "Shall we grab a fika tomorrow?"],
  ["Jag måste gå nu.", "I have to go now."],
  ["Det låter bra.", "That sounds good."],
  ["Jag jobbar som lärare.", "I work as a teacher."],
  ["Igår träffade jag en vän.", "Yesterday I met a friend."],
  ["På helgen brukar jag träna.", "On weekends I usually work out."],
  ["Jag tror att det blir regn.", "I think it's going to rain."],
  ["Kan jag betala med kort?", "Can I pay by card?"],
  ["Vi ses på fredag!", "See you on Friday!"],
  ["Jag håller med dig.", "I agree with you."],
  ["Det spelar ingen roll.", "It doesn't matter."],
];

const cognates = [
  ["bok", "book"],
  ["hus", "house"],
  ["vatten", "water"],
  ["sommar", "summer"],
  ["vinter", "winter"],
  ["fisk", "fish"],
  ["hand", "hand"],
  ["lampa", "lamp"],
  ["kaffe", "coffee"],
  ["grön", "green"],
];

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-8 rounded-2xl border border-navy-700 bg-navy-800/60 p-6 leading-relaxed">
      {children}
    </aside>
  );
}

function PinImage({
  src,
  alt,
  pinDescription,
  maxWidthClass = "max-w-sm",
}: {
  src: string;
  alt: string;
  pinDescription: string;
  maxWidthClass?: string;
}) {
  return (
    // Plain <img>: these are pre-rendered PNGs at stable URLs so Pinterest
    // can save them directly — no optimizer indirection. The file stays
    // 1000x1500; only the display size is constrained.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={1000}
      height={1500}
      loading="lazy"
      data-pin-description={pinDescription}
      data-pin-url={`${SITE_URL}/learn-swedish-fast`}
      className={`mx-auto my-10 h-auto w-full rounded-2xl border border-navy-700 ${maxWidthClass}`}
    />
  );
}

export default function LearnSwedishFastPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title,
      description: articleDescription(article),
      url: `${SITE_URL}/${article.slug}`,
      datePublished: article.publishedTime,
      dateModified: article.modifiedTime ?? article.publishedTime,
      image: articleImage(article),
      author: {
        "@type": "Organization",
        name: article.author ?? "Swescroll",
        url: SITE_URL,
      },
      publisher: { "@type": "Organization", name: "Tinywave AB" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  return (
    <>
      <ArticleAnalytics page="learn-swedish-fast" />
      {/* No browser prop: this page is static, so the notice self-detects */}
      <InAppBrowserNotice />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <a href="/" className="text-sm text-muted hover:text-accent">
          ← swescroll.com
        </a>
        <h1 className="mt-6 font-display text-4xl font-black leading-tight md:text-5xl">
          9 Ways to Learn Swedish Fast (Without Moving to Sweden)
        </h1>
        <p className="mt-3 text-sm text-muted">
          Published 6 August 2026 · about 8 minutes
        </p>

        <article
          className="leading-relaxed text-muted [&_h2]:mt-14 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:text-ink [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink [&_p]:mt-4 [&_strong]:text-ink"
        >
          <p>
            Most English speakers who stall on Swedish don&apos;t stall because
            the grammar is hard. They stall because the grammar is genuinely
            easy — and they mistake that for progress. Swedish verbs never
            change by person (<em>jag är, du är, hon är</em>), so you sail
            through Duolingo feeling brilliant, then freeze at the ICA checkout
            the first time a cashier says something at full speed.
          </p>
          <p>
            The real bottlenecks are three: word gender (<em>en</em> versus{" "}
            <em>ett</em>), verb-second word order, and raw listening speed.
            The nine methods below take roughly 90 minutes a day and are
            sequenced so those hard parts become automatic early. Can you
            learn Swedish in 3 months this way? Honestly: this pace produces
            comfortable A2, and functional B1 for a motivated learner — real
            conversations, not fluency.
          </p>

          <Callout>
            <p className="!mt-0">
              <strong>Short on time?</strong> Methods 1, 5 and 8 produce most
              of the result: the 1,000-word core, daily Klartext shadowing,
              and 30 minutes of real speaking a week.
            </p>
          </Callout>

          <PinImage
            src="/learn-swedish-fast/pin/hero"
            alt="Cover graphic for the article: 9 ways to learn Swedish fast in about 90 minutes a day, without moving to Sweden"
            pinDescription="Learn Swedish fast with 9 proven methods: the 1,000-word core, V2 word order drills, Klartext shadowing and more — a realistic 90-minute daily plan for busy beginners."
            maxWidthClass="max-w-[460px]"
          />

          <h2>Why Swedish is faster to learn than you think</h2>
          <p>
            The US Foreign Service Institute puts Swedish in its easiest
            category for English speakers, at 552 to 690 class hours, and
            Sweden ranks 8th of 123 countries for English proficiency. Both
            figures, with their sources, are on our{" "}
            <Link
              href="/swedish-language-statistics"
              className="text-ink underline decoration-navy-700 underline-offset-2 hover:text-accent"
            >
              Swedish language statistics
            </Link>{" "}
            page. The short version: the language is close to English, and
            the people you practise on will understand you even when you get
            it wrong.
          </p>

          <h3>One verb form for every person</h3>
          <p>
            In Spanish you learn six forms of every verb. In Swedish you learn
            one: <em>jag är, du är, hon är, vi är, ni är, de är</em>. That
            single fact deletes the conjugation tables that eat the first six
            months of most languages. It&apos;s also why early Swedish feels
            deceptively frictionless — the difficulty is hiding elsewhere.
          </p>

          <h3>Cognates you already know</h3>
          <p>
            Swedish and English are close Germanic cousins, so a big slice of
            core vocabulary is nearly free:
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2">
            {cognates.map(([sv, en]) => (
              <li key={sv}>
                <strong>{sv}</strong> — {en}
              </li>
            ))}
          </ul>

          <h3>The three things that actually slow you down</h3>
          <p>
            Every noun is either an <em>en</em>-word or an <em>ett</em>-word,
            and you can&apos;t reliably guess from the meaning. The verb must
            be the second element of a main clause, which quietly breaks every
            English sentence you translate in your head. And spoken Swedish
            runs together in a way written Swedish doesn&apos;t prepare you
            for. Everything below is aimed at these three.
          </p>

          <h2>9 ways to learn Swedish fast</h2>

          <h3>1. Start with the 1,000-word core, not the alphabet</h3>
          <p>
            The 1,000 most common Swedish words cover the bulk of everyday
            speech. Learning them first — before grammar drills, before
            pronunciation perfection — is the closest thing to a cheat code
            this language has. Twenty new words a day gets you through the
            core in under two months, and every other method on this list
            works better once the words are in place.
          </p>

          <h3>2. Never learn a noun without its article</h3>
          <p>
            Don&apos;t learn <em>bil</em> (car); learn <em>en bil</em>.
            Don&apos;t learn <em>hus</em> (house); learn <em>ett hus</em>.
            Gender controls the definite form (<em>bilen, huset</em>),
            adjective endings (<em>en grön bil, ett grönt hus</em>) and
            plurals — so a bare noun is a word you&apos;ll have to learn
            twice.
          </p>
          <Callout>
            <p className="!mt-0">
              <strong>Rule of thumb:</strong> about three nouns in four are{" "}
              <em>en</em>-words, and people, animals and professions almost
              always are. When you must guess, guess <em>en</em> — you&apos;ll
              be right about three times out of four.
            </p>
          </Callout>

          <h3>3. Drill tense, not person — Swedish gives you that free</h3>
          <p>
            Since verbs never change by person, all your verb energy should go
            into tense: <em>äter, åt, har ätit, ska äta</em> (eat, ate, have
            eaten, will eat). Drill one verb across its four everyday tenses
            rather than one tense across six persons. It&apos;s the single
            most efficient reallocation of study time Swedish offers.
          </p>

          <PinImage
            src="/learn-swedish-fast/pin/v2-word-order"
            alt="Graphic of the Swedish V2 rule showing the same sentence three ways: Jag äter frukost idag and Idag äter jag frukost are correct, Idag jag äter frukost is wrong"
            pinDescription="Swedish grammar made simple: the V2 rule shown with one sentence reordered three ways. Why Idag äter jag is correct and Idag jag äter is the classic English-speaker mistake."
          />

          <h3>4. Make V2 word order automatic</h3>
          <p>
            The verb sits second in every Swedish main clause. Lead with the
            subject and it feels like English: <em>Jag äter frukost idag.</em>{" "}
            Lead with anything else and the verb still comes second, so
            subject and verb swap: <em>Idag äter jag</em> — never{" "}
            <em>Idag jag äter</em>. Drill it deliberately: take one sentence
            and re-say it starting with the time, the place, the object. Ten
            minutes of this a few times a week makes the inversion automatic
            before the English habit fossilizes.
          </p>

          <h3>5. Shadow Klartext from Sveriges Radio every morning</h3>
          <p>
            <em>Klartext</em> is Sveriges Radio&apos;s daily news in easy
            Swedish — short, slow, and free. Don&apos;t just listen: shadow
            it. Play a sentence, pause, repeat it aloud, mimicking rhythm and
            melody. Ten minutes a morning attacks the two bottlenecks no app
            touches: listening speed and pronunciation. This is the fastest
            way to learn Swedish listening comprehension without living in
            Sweden.
          </p>

          <h3>6. Switch SVT Play to Swedish subtitles, not English ones</h3>
          <p>
            English subtitles turn Swedish TV into English TV with background
            noise. Swedish subtitles force your ear and eye to converge on the
            same words, so you learn how spelled Swedish maps to spoken
            Swedish — which is most of what makes natives &quot;too fast&quot;.
            SVT Play is free and nearly everything on it carries Swedish
            subtitles.
          </p>

          <h3>7. Build 20 sentence frames you can swap words into</h3>
          <p>
            A frame is a sentence you know cold, where you can swap out one
            slot: <em>Jag skulle vilja ha en kaffe</em> becomes{" "}
            <em>… en öl, … ett kvitto, … en returbiljett</em>. Twenty frames
            plus the 1,000-word core equals thousands of sentences you can
            produce under pressure. Here are twenty worth owning:
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-6">
            {frames.map(([sv, en]) => (
              <li key={sv}>
                <strong>{sv}</strong> — {en}
              </li>
            ))}
          </ol>

          <h3>8. Force 30 minutes of speaking a week</h3>
          <p>
            Not when you feel ready — from month one. An italki tutor, a
            språkcafé at the local library, or a tandem partner who wants your
            English: any of them works. Thirty minutes a week is a small
            enough commitment to survive contact with real life, and it&apos;s
            the difference between knowing Swedish and being able to say it.
          </p>

          <h3>9. Fix the sj-sound and pitch accent before they fossilize</h3>
          <p>
            Two pronunciation features mark you instantly: the <em>sj</em>-
            sound in <em>sju, sjuk, station</em> (a breathy sound English
            simply lacks), and pitch accent — <em>anden</em> (the duck) and{" "}
            <em>anden</em> (the spirit) are spelled identically and separated
            only by melody. You don&apos;t need perfection; you need to
            practice both early, because pronunciation habits set like
            concrete after the first few months.
          </p>

          <h2>How to learn Swedish quickly on 90 minutes a day</h2>
          <p>
            None of the above requires a free evening — it requires a
            structure that survives a normal workday. Split the 90 minutes
            into three blocks:
          </p>

          <h3>The morning block: 20 minutes vocabulary, 10 minutes Klartext</h3>
          <p>
            Vocabulary first, while your head is fresh: twenty minutes on the
            1,000-word core, articles included. Then one Klartext episode,
            shadowed out loud. Thirty minutes, done before breakfast is over.
          </p>

          <h3>The dead time block: flashcards instead of scrolling</h3>
          <p>
            The 30 minutes you spend in queues, on the bus, and reflexively
            opening TikTok are the easiest study time you&apos;ll ever find,
            because they&apos;re already lost. This is what Swescroll was
            built for: it locks the apps you chose — TikTok, Instagram,
            whatever eats your time — behind Swedish flashcards, so every
            correct card earns scroll time. Method 1 stops being a discipline
            problem, because the scroll itself becomes the vocabulary session.
          </p>
          <p className="!mt-6">
            <AppStoreButton variant="secondary" location="article_dead_time">
              Get Swescroll on the App Store →
            </AppStoreButton>
          </p>

          <h3>The evening block: 30 minutes input, one output task</h3>
          <p>
            An episode of something on SVT Play with Swedish subtitles, then
            one small act of production before bed: three sentences in a
            journal, a voice note to a tandem partner, or re-telling the plot
            out loud to nobody. Input plus a little output beats input alone.
          </p>

          <PinImage
            src="/learn-swedish-fast/pin/daily-schedule"
            alt="Vertical schedule graphic splitting 90 minutes of daily Swedish study into a morning block, a dead-time block and an evening block"
            pinDescription="A 90-minute-a-day Swedish study routine: morning vocabulary and Klartext shadowing, flashcards in dead time instead of scrolling, and evening SVT Play with Swedish subtitles."
          />

          <h2>What 30, 60 and 90 days actually look like</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-navy-700 font-display text-ink">
                  <th className="py-3 pr-4 font-bold">Day</th>
                  <th className="py-3 pr-4 font-bold">What you can say</th>
                  <th className="py-3 pr-4 font-bold">What you can understand</th>
                  <th className="py-3 font-bold">What to add next</th>
                </tr>
              </thead>
              <tbody className="align-top">
                <tr className="border-b border-navy-700">
                  <td className="py-3 pr-4 font-bold text-accent">30</td>
                  <td className="py-3 pr-4">
                    Introduce yourself, order, ask prices and directions using
                    your frames
                  </td>
                  <td className="py-3 pr-4">
                    Klartext gist; slow, patient speech aimed at you
                  </td>
                  <td className="py-3">Past tense; ten more frames</td>
                </tr>
                <tr className="border-b border-navy-700">
                  <td className="py-3 pr-4 font-bold text-accent">60</td>
                  <td className="py-3 pr-4">
                    Talk about your day, your work and your plans across tenses
                  </td>
                  <td className="py-3 pr-4">
                    Most of Klartext; SVT shows with Swedish subtitles
                  </td>
                  <td className="py-3">
                    Weekly 30-minute conversations, no English fallback
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-accent">90</td>
                  <td className="py-3 pr-4">
                    Hold a ten-minute conversation; handle shops, cafés and
                    small talk entirely in Swedish
                  </td>
                  <td className="py-3 pr-4">
                    Normal-speed TV with subtitles; radio gist without
                  </td>
                  <td className="py-3">
                    Drop subtitles gradually; start B1 grammar
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Mistakes that cost you months</h2>

          <h3>Learning gendered nouns bare and relearning them later</h3>
          <p>
            The most expensive shortcut in Swedish. A noun without its article
            feels learned but isn&apos;t usable — the gender decides its
            definite form, its adjectives and its plural.
          </p>
          <Callout>
            <p className="!mt-0">
              <strong>The cost, in numbers:</strong> going back to re-learn
              the gender of 500 bare nouns takes about three weeks of study
              time you could have spent speaking. Learn <em>en bil</em> and{" "}
              <em>ett hus</em> once, and the problem never exists.
            </p>
          </Callout>

          <h3>Studying only with English subtitles on</h3>
          <p>
            It feels like immersion and measures as zero. Your brain reads the
            English and files the Swedish as ambience. Swedish subtitles or,
            eventually, none.
          </p>

          <h3>Waiting until you feel ready to speak</h3>
          <p>
            &quot;Ready&quot; is a feeling that arrives <em>after</em> you
            start speaking, never before. Every week you delay method 8 is a
            week your pronunciation and word order fossilize in silence.
          </p>

          <h2>FAQ</h2>
          {faq.map(({ q, a }) => (
            <section key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </section>
          ))}

          <h2>Your first week, starting today</h2>
          <p>
            You don&apos;t need the perfect app stack or a move to Stockholm.
            You need seven days of small, concrete wins — save this checklist
            and work down it:
          </p>

          <PinImage
            src="/learn-swedish-fast/pin/first-week"
            alt="Seven-day starter checklist graphic with one small Swedish task per day, from setting up flashcards to booking a first speaking session"
            pinDescription="Seven-day plan for learning Swedish from zero: daily flashcards, en and ett articles, Klartext listening, V2 sentence practice, Swedish subtitles and a first speaking session."
          />

          <p>
            And if day one — actually doing the flashcards instead of
            scrolling — is where your plans usually die, put the scroll to
            work instead. Swescroll locks your time-eating apps behind those
            same flashcards: every correct card earns app time, 8,400+ words
            from A1 to C2, on iPhone.
          </p>
          <p className="!mt-8">
            <AppStoreButton location="article_closing">
              Start learning on the App Store
            </AppStoreButton>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
