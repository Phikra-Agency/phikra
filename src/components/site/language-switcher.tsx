"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useApp } from "@/stores/use-app";
import { useLang } from "@/components/site/use-t";

/**
 * LanguageSwitcher — FR/EN toggle with an explicit dropdown.
 */
export function LanguageSwitcher() {
  const lang = useLang();
  const setLang = useApp((s) => s.setLang);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  // Move focus into the list when it opens so keyboard users are not stranded.
  useEffect(() => {
    if (open) optionRefs.current[0]?.focus();
  }, [open]);

  const langs: { code: "fr" | "en"; label: string }[] = [
    { code: "fr", label: "Français" },
    { code: "en", label: "English" },
  ];
  const currentLanguage = lang === "fr" ? "Français" : "English";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`Changer de langue / Change language — ${currentLanguage}`}
        className="group inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-bone-muted transition-colors hover:text-bone"
      >
        <Globe className="h-3.5 w-3.5 text-crimson-text" />
        <span
          aria-current={lang === "fr" ? "true" : undefined}
          className={
            lang === "fr"
              ? "text-bone underline decoration-crimson-text underline-offset-4"
              : "text-bone-dim"
          }
        >
          FR
        </span>
        <span className="text-bone-dim">/</span>
        <span
          aria-current={lang === "en" ? "true" : undefined}
          className={
            lang === "en"
              ? "text-bone underline decoration-crimson-text underline-offset-4"
              : "text-bone-dim"
          }
        >
          EN
        </span>
        <ChevronDown
          className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-full z-50 mt-2 min-w-[140px] border border-line bg-elevated p-1"
          >
            {langs.map((l) => (
              <li key={l.code}>
                <button
                  ref={(node) => {
                    optionRefs.current[l.code === "fr" ? 0 : 1] = node;
                  }}
                  type="button"
                  aria-current={lang === l.code ? "true" : undefined}
                  onClick={() => {
                    setLang(l.code);
                    setOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                    e.preventDefault();
                    const index = langs.findIndex((x) => x.code === l.code);
                    const next =
                      (index + (e.key === "ArrowDown" ? 1 : -1) + langs.length) %
                      langs.length;
                    optionRefs.current[next]?.focus();
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
                    lang === l.code
                      ? "text-crimson-text"
                      : "text-bone-muted hover:text-bone"
                  }`}
                >
                  <span>{l.label}</span>
                  {lang === l.code && <Check className="h-3.5 w-3.5 text-crimson-text" aria-hidden />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
