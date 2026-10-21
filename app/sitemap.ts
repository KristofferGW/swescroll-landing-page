import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date(), priority: 1 },
    {
      url: `${SITE_URL}/learn-swedish-fast`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/swedish-language-statistics`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/subway-noise-poll`,
      lastModified: new Date(),
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/citizenship-test`,
      lastModified: new Date(),
      priority: 0.8,
    },
    { url: `${SITE_URL}/privacy`, lastModified: new Date(), priority: 0.3 },
  ];
}
