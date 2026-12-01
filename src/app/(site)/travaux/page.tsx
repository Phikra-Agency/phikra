import type { Metadata } from "next";
import { PortfolioPage } from "@/components/pages/portfolio";

export const metadata: Metadata = {
  title: "Travaux",
  description: "Sélection de projets de démonstration par PHIKRA.",
  alternates: { canonical: "/travaux" },
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  const initialCategory = typeof category === "string" ? category : "all";

  return (
    <PortfolioPage key={initialCategory} initialCategory={initialCategory} />
  );
}
