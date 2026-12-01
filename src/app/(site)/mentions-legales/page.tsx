import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site PHIKRA.",
  alternates: { canonical: "/mentions-legales" },
};

export default function Page() {
  return <LegalPage type="legal" />;
}
