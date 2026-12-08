import type { Metadata, Viewport } from "next";
import { DM_Mono, Great_Vibes, Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/site/app-provider";
import { siteConfig } from "@/lib/site-config";

const instrumentSans = Instrument_Sans({
  variable: "--font-body-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

// Hero-only script accent. Kept out of the display stack so the rest of the
// site keeps the display face's editorial voice.
const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PHIKRA — Creative Intelligence Studio | WE THINK. YOU LEAD.",
    template: "%s — PHIKRA",
  },
  description:
    "PHIKRA est un studio de création qui pense avant de produire. Stratégie, branding, image, digital. On construit des marques qui se tiennent.",
  keywords: [
    "PHIKRA",
    "studio créatif",
    "agence de marque",
    "branding",
    "stratégie de marque",
    "audiovisuel",
    "motion design",
    "design digital",
    "Maroc",
    "creative studio",
  ],
  authors: [{ name: "PHIKRA" }],
  creator: "PHIKRA",
  metadataBase: new URL(siteConfig.url),
  // Canonicals live on each route; the root must not claim "/" for every page.
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    url: siteConfig.url,
    siteName: "PHIKRA",
    title: "PHIKRA — Creative Intelligence Studio",
    description:
      "WE THINK. YOU LEAD. Studio de création. Stratégie, branding, image, digital.",
    images: [
      {
        url: "/logo.svg",
        width: 1200,
        height: 630,
        alt: "PHIKRA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PHIKRA — Creative Intelligence Studio",
    description: "WE THINK. YOU LEAD. Stratégie, branding, image, digital.",
    images: ["/logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  category: "design",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PHIKRA",
  alternateName: "PHIKRA — Creative Intelligence Studio",
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.svg`,
  slogan: "WE THINK. YOU LEAD.",
  description:
    "Studio de création qui pense avant de produire. Stratégie, branding, image, digital.",
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.contact.address.line1,
    addressLocality: siteConfig.contact.address.city,
    addressCountry: "MA",
  },
  sameAs: [
    siteConfig.social.instagram,
    siteConfig.social.linkedin,
    siteConfig.social.behance,
  ].filter(Boolean),
  knowsAbout: [
    "Brand strategy",
    "Brand identity",
    "Brand design",
    "Art direction",
    "Brand films",
    "Motion design",
    "Photography",
    "Editorial design",
    "Digital product design",
    "Next.js development",
    "Web performance",
    "Creative direction",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <body
        className={`${instrumentSans.variable} ${newsreader.variable} ${dmMono.variable} ${greatVibes.variable} antialiased bg-background text-foreground`}
      >

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
