import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/services";

export const metadata: Metadata = {
  title: "Expertise",
  description: "Stratégie, branding, audiovisuel, digital et social.",
  alternates: { canonical: "/expertise" },
};

export default function Page() {
  return <ServicesPage />;
}
