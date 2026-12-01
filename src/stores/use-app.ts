/**
 * PHIKRA — application store
 *
 * Only the language preference lives on the client now. Pages are real routes,
 * so the view and its parameter come from the URL.
 */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Lang } from "@/lib/content";

export interface AppState {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      lang: "fr",

      setLang: (lang) => {
        set({ lang });
        if (typeof document !== "undefined") {
          document.documentElement.lang = lang;
        }
      },
    }),
    {
      name: "phikra-lang",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lang: state.lang }),
      onRehydrateStorage: () => (state) => {
        if (state && typeof document !== "undefined" && state.lang) {
          document.documentElement.lang = state.lang;
        }
      },
    }
  )
);
