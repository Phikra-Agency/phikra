import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Parlons de votre projet. Réponse sous 48 h.",
  alternates: { canonical: "/contact" },
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const requestedService = typeof service === "string" ? service : undefined;

  return <ContactPage requestedService={requestedService} />;
}
