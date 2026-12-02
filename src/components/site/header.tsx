"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/components/site/use-t";
import { useLang } from "@/components/site/use-t";
import { Logo } from "@/components/site/logo";
import { LanguageSwitcher } from "@/components/site/language-switcher";
import { Magnetic } from "@/components/site/magnetic";
import { navItems } from "@/lib/content";
import { activeView, pathFor } from "@/lib/routes";

export function Header() {
  const t = useT();
  const lang = useLang();
  const pathname = usePathname();
  const view = activeView(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[backdrop-filter,background-color,border-color] duration-300 ${
          scrolled
            ? "border-b border-line bg-ink/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-px flex h-16 items-center justify-between md:h-20">
          <Logo size="md" />

          {/* Center nav (desktop) */}
          <nav className="hidden items-center gap-6 xl:flex" aria-label="Navigation principale">
            {navItems.map((item) => {
              const active = view === item.view;
              return (
                <Link
                  key={item.key}
                  href={pathFor(item.view)}
                  aria-current={active ? "page" : undefined}
                  className={`group relative inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                    active ? "text-bone" : "text-bone-muted hover:text-bone"
                  }`}
                >
                  {item.label[lang]}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-crimson" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right cluster — aligned vertically */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex md:items-center">
              <LanguageSwitcher />
            </div>
            <Magnetic strength={0.25} className="hidden md:inline-block">
              <Link href="/contact" className="btn-crimson whitespace-nowrap">
                {t("nav.cta")}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Magnetic>

            {/* Mobile hamburger */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center text-bone xl:hidden"
              aria-label={t("common.menu")}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t("common.menu")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex flex-col bg-ink xl:hidden"
          >
            <div className="container-px flex h-16 items-center justify-between md:h-20">
              <Logo size="md" onClick={() => setMenuOpen(false)} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center text-bone"
                aria-label={t("common.close")}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center px-6">
              {navItems.map((item, i) => {
                const active = view === item.view;
                return (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.06 * i + 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={pathFor(item.view)}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-baseline gap-4 border-b border-line py-5 text-left"
                    >
                      <span className="font-mono text-xs text-crimson-text">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`display text-2xl transition-colors md:text-3xl lg:text-4xl ${
                          active ? "text-crimson-text" : "text-bone group-hover:text-crimson-text"
                        }`}
                      >
                        {item.label[lang]}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="container-px flex flex-col items-stretch gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
              <LanguageSwitcher />
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="btn-crimson w-full justify-center sm:w-auto"
              >
                {t("nav.cta")}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
