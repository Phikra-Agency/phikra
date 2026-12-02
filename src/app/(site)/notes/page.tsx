import type { Metadata } from "next";
import { NewsPage } from "@/components/pages/news";

export const metadata: Metadata = {
  title: "Notes",
  description: "Notes sur la marque, l’image et le métier.",
  alternates: { canonical: "/notes" },
};

export default function Page() {
  return <NewsPage />;
}
