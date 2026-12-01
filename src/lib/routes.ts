import type { View } from "@/lib/content";

/**
 * One source of truth for the public URLs. The old hash views map onto these
 * real routes: /#/portfolio became /travaux, /#/project/x became /travaux/x,
 * and so on.
 */
export function pathFor(view: View, param?: string | null): string {
  switch (view) {
    case "home":
      return "/";
    case "agency":
      return "/agence";
    case "services":
      return "/expertise";
    case "portfolio":
      return "/travaux";
    case "project":
      return param ? `/travaux/${encodeURIComponent(param)}` : "/travaux";
    case "news":
      return "/notes";
    case "article":
      return param ? `/notes/${encodeURIComponent(param)}` : "/notes";
    case "contact":
      return param ? `/contact?service=${encodeURIComponent(param)}` : "/contact";
    case "legal":
      return "/mentions-legales";
    case "privacy":
      return "/confidentialite";
    default:
      return "/";
  }
}

/** Which nav item should look active for a pathname. */
export function activeView(pathname: string): View {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/agence")) return "agency";
  if (pathname.startsWith("/expertise")) return "services";
  if (pathname.startsWith("/travaux")) return "portfolio";
  if (pathname.startsWith("/notes")) return "news";
  if (pathname.startsWith("/contact")) return "contact";
  if (pathname.startsWith("/mentions-legales")) return "legal";
  if (pathname.startsWith("/confidentialite")) return "privacy";
  return "home";
}

const HASH_VIEWS: Record<string, View> = {
  home: "home",
  agency: "agency",
  services: "services",
  portfolio: "portfolio",
  project: "project",
  news: "news",
  article: "article",
  contact: "contact",
  legal: "legal",
  privacy: "privacy",
};

/** Translate a legacy `#/view/param` link into its route. */
export function legacyPathFromHash(hash: string): string | null {
  if (!hash.startsWith("#/")) return null;
  const raw = hash.replace(/^#\/?/, "");
  if (!raw) return null;
  const [first, second] = raw.split("/");
  const view = HASH_VIEWS[first];
  if (!view) return null;
  return pathFor(view, second ? decodeURIComponent(second) : null);
}
