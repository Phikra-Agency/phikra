# Chart

Stack: Next.js 16 (App Router), React 19, Tailwind CSS 4, shadcn/ui, motion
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
- Color: graphite `#0a0a0c`, logo bone `#e8ddd8`, logo crimson `#e50740` and a lighter text step `#ff3d5a`. Crimson is reserved for the logo, film frame numbers, focus, selection and errors. The logo SVG is the source; `src/app/globals.css` holds the roles.
- Type: Newsreader for display, Instrument Sans for body, DM Mono for labels and metadata, Great Vibes for the hero script. Display is sentence case at 600; labels are sentence case with light tracking.
- Keep: the dark-only editorial palette, the film-strip approach section, the Great Vibes hero and the quiet chrome. These are the studio's identity, not template leftovers.

## Accepted
- Film-strip approach section: four stats in 35mm frames with sprocket perforations and edge numbers. Kept as the signature detail, 2026-12-07.
- Demo projects, demo contact details and legal placeholders: the site is explicitly labelled "Site de démonstration" until real content arrives.

## Off limits
- Contact submission backend, Prisma schema and rate limiting: business logic.
- Any real client name, quote, logo or number: must come from the owner.
