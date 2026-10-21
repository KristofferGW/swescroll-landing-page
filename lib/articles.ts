import type { Metadata } from "next";
import { SITE_URL } from "./config";

export const SITE_NAME = "Swescroll";

const DEFAULT_AUTHOR = "Swescroll";
/** Site-wide card, used when an article brings no image of its own. */
const DEFAULT_OG_IMAGE = "/opengraph-image";
const DEFAULT_DESCRIPTION =
  "Swescroll locks the apps that eat your time behind Swedish flashcards. Every correct card earns app time.";
const DESCRIPTION_MAX = 155;

export type Article = {
  /** Path segment. The canonical URL is SITE_URL + "/" + slug. */
  slug: string;
  title: string;
  /** Preferred summary. Falls back to `lead`, then to the site description. */
  description?: string;
  /** Plain-text opening of the article, trimmed when `description` is absent. */
  lead?: string;
  /** Date or datetime. Normalised to full ISO 8601 in the meta tag. */
  publishedTime: string;
  modifiedTime?: string;
  author?: string;
  /** Path or absolute URL. Made absolute; falls back to the site card. */
  image?: string;
  imageAlt?: string;
};

/**
 * Every article on the site. Adding an entry here is what gives a new
 * article its Open Graph, Twitter and canonical tags — see buildArticleMetadata.
 */
export const ARTICLES = {
  "learn-swedish-fast": {
    slug: "learn-swedish-fast",
    title: "9 Ways to Learn Swedish Fast (Without Moving to Sweden)",
    description:
      "Want to learn Swedish fast? These 9 methods build real speaking ability in about 90 minutes a day, no move to Stockholm needed.",
    publishedTime: "2026-08-06",
    modifiedTime: "2026-08-06",
    author: "Swescroll",
    image: "/learn-swedish-fast/opengraph-image",
    imageAlt: "9 Ways to Learn Swedish Fast (Without Moving to Sweden)",
  },
  "swedish-language-statistics": {
    slug: "swedish-language-statistics",
    title: "Swedish Language Statistics 2026: Speakers, Learners, SFI, Jobs",
    description:
      "50+ Swedish language statistics for 2026, every one traced to its primary source: speakers, Duolingo learners, SFI results, immigration, English in Sweden.",
    publishedTime: "2026-09-15",
    modifiedTime: "2026-09-15",
    author: "Swescroll",
    image: "/swedish-language-statistics/opengraph-image",
    imageAlt: "Swedish Language Statistics 2026 — verified figures from primary sources",
  },
  "subway-noise-poll": {
    slug: "subway-noise-poll",
    title:
      "We Asked Sweden What Volume the Subway Should Be. Silence Won. (A Joke Poll)",
    description:
      "A made-up poll of 2,412 imaginary Swedes on tunnelbana noise. Knäpptyst — dead silent — won with 61%. Satire, plus the real Swedish silence vocabulary.",
    publishedTime: "2026-10-20",
    modifiedTime: "2026-10-20",
    author: "Swescroll",
    image: "/subway-noise-poll/opengraph-image",
    imageAlt:
      "Poll: how loud should the Swedish subway be? 61% voted knäpptyst — dead silent",
  },
} satisfies Record<string, Article>;

export type ArticleSlug = keyof typeof ARTICLES;

export function absoluteUrl(pathOrUrl: string): string {
  return /^https?:\/\//.test(pathOrUrl)
    ? pathOrUrl
    : new URL(pathOrUrl, SITE_URL).toString();
}

/** Trims at a word boundary so the fallback never cuts mid-word. */
function trimTo(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

/** description → lead (trimmed) → site description. Never empty. */
export function articleDescription(article: Article): string {
  if (article.description?.trim()) return article.description.trim();
  if (article.lead?.trim()) return trimTo(article.lead, DESCRIPTION_MAX);
  return DEFAULT_DESCRIPTION;
}

/** "2026-08-06" → "2026-08-06T00:00:00.000Z"; full datetimes pass through. */
function toIso8601(value: string): string {
  const parsed = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value,
  );
  return Number.isNaN(parsed.getTime()) ? value : parsed.toISOString();
}

export function articleImage(article: Article): string {
  return absoluteUrl(article.image ?? DEFAULT_OG_IMAGE);
}

/**
 * The single source of every article's head tags. Sets og:*, article:*,
 * twitter:* and the canonical link, so nothing is inherited from the root
 * layout and nothing has to be repeated per article.
 */
export function buildArticleMetadata(article: Article): Metadata {
  const url = absoluteUrl(`/${article.slug}`);
  const description = articleDescription(article);
  const image = articleImage(article);
  const author = article.author ?? DEFAULT_AUTHOR;

  return {
    title: article.title,
    description,
    authors: [{ name: author }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description,
      url,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: article.imageAlt ?? article.title,
        },
      ],
      publishedTime: toIso8601(article.publishedTime),
      modifiedTime: toIso8601(article.modifiedTime ?? article.publishedTime),
      authors: [author],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
      images: [image],
    },
  };
}
