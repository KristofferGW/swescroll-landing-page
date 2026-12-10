# swescroll.com

The website for [Swescroll](https://swescroll.com), an iPhone and Android app
that locks distracting apps behind Swedish flashcards. Every correct card earns
time in the apps you locked.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.
Deployed on Vercel.

<p>
  <img src="public/screenshots/1tiktokislocked.PNG" width="200" alt="The lock screen: TikTok is locked by Swescroll">
  <img src="public/screenshots/2flashcardminute.PNG" width="200" alt="A flashcard answered correctly, earning 30 seconds">
  <img src="public/screenshots/5cantquit.PNG" width="200" alt="The home screen, with 40 minutes of earned app time">
</p>

## What's here

| Route | Rendering | What it is |
| --- | --- | --- |
| `/` | Dynamic | Landing page. The store button matches the visitor's platform. |
| `/[source]` | Dynamic | The same page under an attribution URL such as `/pinterest`. |
| `/citizenship-test` | Dynamic | Ten random civics questions, then an email form. |
| `/learn-swedish-fast` | Static | Article, with Pinterest images generated at build time. |
| `/swedish-language-statistics` | Static | Sourced statistics, rendered from one data module. |
| `/subway-noise-poll` | Static | A joke poll. |

## Some of the decisions

**Platform detection happens on the server.** The landing page reads the user
agent in a Server Component, so the right store button is in the first HTML.
There is no flash, and the page works without JavaScript. The cost is dynamic
rendering, which is why the articles, where it matters less, stay static and
detect on the client instead. See [`LandingPage.tsx`](components/LandingPage.tsx).

**In-app browsers get special treatment.** App Store links fail silently inside
TikTok's and Instagram's iOS browsers, so those visitors see a notice telling
them how to get out. See [`InAppBrowserNotice.tsx`](components/InAppBrowserNotice.tsx).

**The quiz form is a Server Action.** [`actions.ts`](app/citizenship-test/actions.ts)
validates on the server and only then talks to MailerLite. Modules that touch
secrets import `server-only`, so pulling one into a Client Component breaks the
build.

**Articles have one source of truth.** An entry in [`lib/articles.ts`](lib/articles.ts)
produces the Open Graph tags, Twitter card, canonical link, JSON-LD and sitemap
entry, so they can't disagree.

**Social images are code.** Every Open Graph card and Pinterest pin is drawn
with `next/og` from shared colour tokens. See [`lib/og-card.tsx`](lib/og-card.tsx).

**Analytics without a cookie banner.** PostHog runs with in-memory persistence
and loads after hydration, so it leaves nothing on the device and stays out of
the initial bundle. See [`Analytics.tsx`](components/Analytics.tsx).

## Running it

```bash
npm install
npm run dev
```

It runs without any configuration. To turn on analytics and the quiz emails,
copy [`.env.example`](.env.example) to `.env.local` and fill it in.

| Command | Does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generates route types, then runs TypeScript |
| `npm run civics` | Rebuilds the quiz questions from `data/civics.csv` |

## Licence

The code is public to be read, not reused: no licence is granted. The bundled
fonts, Fraunces and Geist, are under the [SIL Open Font License](fonts/).
