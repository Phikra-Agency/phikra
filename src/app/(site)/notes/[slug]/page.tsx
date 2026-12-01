import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetailPage } from "@/components/pages/article-detail";
import { articles, getArticle } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return {
    title: article.title.fr,
    description: article.excerpt.fr,
    alternates: { canonical: `/notes/${article.slug}` },
    openGraph: {
      title: `${article.title.fr} — PHIKRA`,
      description: article.excerpt.fr,
      type: "article",
      publishedTime: article.date,
      images: [article.cover],
    },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  if (!getArticle(slug)) notFound();

  return <ArticleDetailPage slug={slug} />;
}
