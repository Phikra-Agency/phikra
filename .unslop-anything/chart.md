# Chart

Stack: Next.js 16 (App Router), React 19, Tailwind CSS 4, shadcn/ui, framer-motion, three.js
Platforms: web (desktop and mobile browsers)
Routes: `/`, `/agence`, `/expertise`, `/travaux`, `/travaux/[slug]`, `/notes`, `/notes/[slug]`, `/contact`, `/mentions-legales`, `/confidentialite`
Visits: on

## Top tasks
1. Understand the studio and see the work — home, then portfolio / project detail.
2. Start a project — contact form (the only conversion).

## Users and context
Prospective clients (brands, publishers, institutions) arriving from a link, often on a phone.
They decide in seconds whether the studio is credible, then look for the work and a way to write.

## Brand
- Color: graphite `#0a0a0c`, logo bone `#e8ddd8`, logo crimson `#e50740` for fills and rules, `#ff3d5a` for small text on graphite, and deep wine `#691224` for gradients and glows. The logo SVG is the source; `src/app/globals.css` holds the roles.
- Type: Sora for display, Inter for body, JetBrains Mono for labels and metadata, Great Vibes for the hero script accent.
- Keep: the dark-only editorial palette, the crimson "edge" line, the mono tracked-caps label system, the paper-grain texture. These are the studio's identity, not template leftovers.

## Accepted
- `tracked-caps-label`: the mono uppercase label with letter spacing is the studio's editorial system, used consistently across nav, metadata and section markers. Kept as brand, 2026-12-01.
- `glow-shadow`: the crimson focus glow and button glow come from the "neon crimson edge" brand. Kept as brand, 2026-12-01.
- Curtain preloader: first visit only, graphite-wine velvet, 000–100 counter, 1.5s staggered pleat gather. Skipped for repeat sessions and reduced motion, 2026-12-02.
- `hover-scale` on project imagery: the image zooms inside a fixed frame, a portfolio convention, not a card that changes layout. Kept, 2026-12-01.
- Demo projects, demo contact details and legal placeholders: the site is explicitly labelled "Site de démonstration" until real content arrives.

## Off limits
- Contact submission backend, Prisma schema and rate limiting: business logic.
- Any real client name, quote, logo or number: must come from the owner.
