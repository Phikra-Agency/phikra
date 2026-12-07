"use client";

import { useEffect } from "react";
import { useApp } from "@/stores/use-app";
import { FluidProvider } from "@/lib/fluid-provider";

/**
 * Keeps <html lang> aligned with the language preference and mounts the
 * Fluid Functionalism system once, at the sharp corner step PHIKRA uses.
 */
export function AppProvider({ children }: { children: React.ReactNode }) {
  const lang = useApp((s) => s.lang);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  return <FluidProvider shape="sharp">{children}</FluidProvider>;
}
