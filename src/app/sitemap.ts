import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { articles, projects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: "monthly" | "yearly";
  }> = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "agence", priority: 0.8, changeFrequency: "yearly" },
    { path: "expertise", priority: 0.8, changeFrequency: "yearly" },
    { path: "travaux", priority: 0.9, changeFrequency: "monthly" },
    { path: "notes", priority: 0.7, changeFrequency: "monthly" },
    { path: "contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "mentions-legales", priority: 0.2, changeFrequency: "yearly" },
    { path: "confidentialite", priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}/${route.path}`,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...projects.map((project) => ({
      url: `${base}/travaux/${project.slug}`,
      lastModified: new Date(`${project.year}-01-01`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...articles.map((article) => ({
      url: `${base}/notes/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
