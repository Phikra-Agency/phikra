"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { Cursor } from "@/components/site/cursor";
import { PageTransition } from "@/components/site/page-transition";
import { LoadingScreen } from "@/components/site/loading-screen";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { legacyPathFromHash } from "@/lib/routes";

/** Keep old `#/portfolio` links working after the move to real routes. */
function HashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const path = legacyPathFromHash(window.location.hash);
    if (path) router.replace(path);
  }, [router]);

  return null;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LoadingScreen />
      <div className="relative flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-crimson focus:px-4 focus:py-2 focus:text-on-accent focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider"
        >
          Aller au contenu
        </a>
        <ScrollProgress />
        <Cursor />
        <BackToTop />
        <SmoothScroll />
        <Header />
        <main id="main-content" className="flex-1" role="main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </div>
      <HashRedirect />
    </>
  );
}
