"use client";

import { useEffect } from "react";
import { useApp } from "@/stores/use-app";

/** Keeps <html lang> aligned with the language preference. */
export function AppProvider({ children }: { children: React.ReactNode }) {
  const lang = useApp((s) => s.lang);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  return <>{children}</>;
}
