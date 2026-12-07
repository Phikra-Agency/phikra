"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/components/site/use-t";
import { useLang } from "@/components/site/use-t";
import { LogoIcon } from "@/components/site/logo-icon";
import { ScrollArea } from "@/components/ui/scroll-area";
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
          <LogoIcon size="md" />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center text-bone"
            aria-label={t("common.menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </button>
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
            className="fixed inset-0 z-[70] flex flex-col bg-ink"
          >
            <div className="container-px flex h-16 items-center justify-between md:h-20">
              <LogoIcon size="sm" onClick={() => setMenuOpen(false)} />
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

            <ScrollArea
              orientation="vertical"
              className="min-h-0 flex-1"
              viewportClassName="container-px"
            >
              <div className="flex min-h-full flex-col py-6">
                <nav className="my-auto flex flex-col">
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
                          <span className="font-mono text-xs text-bone-muted">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`display text-2xl transition-colors md:text-3xl lg:text-4xl ${
                              active ? "text-bone" : "text-bone-muted group-hover:text-bone"
                            }`}
                          >
                            {item.label[lang]}
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>
            </ScrollArea>


          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
