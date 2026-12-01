import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Politique de confidentialité du site PHIKRA.",
  alternates: { canonical: "/confidentialite" },
};

export default function Page() {
  return <LegalPage type="privacy" />;
}
