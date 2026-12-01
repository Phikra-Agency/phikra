import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

/**
 * The site currently renders every view from the same document via `#/…`
 * fragments, so those fragments are not indexable URLs. Until real routes
 * exist, list only the document itself rather than eight copies of it.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");

  return [
    {
      url: `${base}/`,
      changeFrequency: "monthly" as const,
      priority: 1,
    },
  ];
}
