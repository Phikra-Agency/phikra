import type { Metadata } from "next";
import { AgencyPage } from "@/components/pages/agency";

export const metadata: Metadata = {
  title: "Agence",
  description:
    "PHIKRA, studio de création à Casablanca. Manifeste, approche et méthode.",
  alternates: { canonical: "/agence" },
};

export default function Page() {
  return <AgencyPage />;
}
