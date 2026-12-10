import type { MetadataRoute } from "next";
import { ARTICLES, absoluteUrl, type Article } from "@/lib/articles";
import { SITE_URL } from "@/lib/config";

// Articles come from the registry, so publishing one lists it here. Dates are
// the articles' own: stamping every URL with the build time would tell
// crawlers that everything changes on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const articles: Article[] = Object.values(ARTICLES);

  return [
    { url: SITE_URL, priority: 1 },
    ...articles.map((article) => ({
      url: absoluteUrl(`/${article.slug}`),
      lastModified: article.modifiedTime ?? article.publishedTime,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/citizenship-test`, priority: 0.8 },
    { url: `${SITE_URL}/privacy`, priority: 0.3 },
  ];
}
