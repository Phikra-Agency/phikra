# PHIKRA — Creative Intelligence Studio

Site vitrine du studio PHIKRA. Next.js 16 (App Router), React 19, Tailwind CSS 4, contenu FR/EN, formulaire de contact relié à SQLite via Prisma.

## Stack

- Next.js 16 / React 19 / TypeScript
- Tailwind CSS 4 (tokens dans `src/app/globals.css`)
- Typographie : Sora (display), Inter (texte), JetBrains Mono (labels), Great Vibes (script du hero)
- Framer Motion, Lenis, three.js
- `three` pinned to `0.182.0`: R3F 9.8 still instantiates the deprecated `THREE.Clock`. Remove the pin when R3F moves to `THREE.Timer`.
- Scroll area Fluid Functionalism (Radix) pour le document et la barre de filtres
- Prisma + SQLite
- Déploiement Docker (Coolify)

## Couleurs

Le logo (`public/logo.svg`) est la source de la palette. Les rôles sont définis une seule fois dans `src/app/globals.css` :

| Rôle | Valeur | Usage |
| --- | --- | --- |
| Graphite | `#0a0a0c` | fonds |
| Bone | `#e8ddd8` | texte principal, filets et champs |
| Crimson | `#e50740` | aplats, bordures, logo, focus |
| Crimson texte | `#ff3d5a` | petit texte sur graphite (5,7:1) |
| Vin profond | `#691224` | dégradés et halo |
| Succès | `#22c55e` | uniquement l'état valide du formulaire |

Utiliser `text-bone`, `text-bone-muted`, `text-bone-dim`, `text-crimson-text` pour le texte, et `bg-crimson` / `border-crimson` pour les aplats et bordures. Éviter les hexadécimaux dans les composants. Les filets décoratifs utilisent `--line` (8 % bone) ; les bordures de contrôles utilisent `--line-strong` (42 % bone, au-dessus de 3:1).

Les erreurs de formulaire associent le crimson à une icône et à un message : la couleur ne porte jamais le sens seule. Le crimson sert aussi d'accent principal ; un futur bouton destructif doit utiliser le vin profond avec `--on-accent`, pas le crimson d'accent. Les copies JS/canvas du logo sont centralisées dans `src/lib/brand-colors.ts`.

## Prérequis

- Node.js 20 ou plus récent (le Dockerfile utilise Node 22)
- npm (le dépôt est verrouillé par `package-lock.json`)

## Installation locale

```bash
npm ci
cp .env.example .env
npm run db:generate
npm run db:push
npm run dev
```

Le site démarre sur `http://localhost:3000`.

Les scripts npm sont multiplateformes : `npm run dev` lance Next directement, `npm run build` prépare la sortie standalone avec `scripts/prepare-standalone.mjs`, et `npm run start` la lance avec `scripts/start-standalone.mjs`.

### Variables d'environnement

Voir `.env.example`.

- En local : `DATABASE_URL="file:./db/custom.db"`
- En conteneur : `DATABASE_URL="file:/data/custom.db"` avec le volume `/data` monté.

## Routes

| URL | Contenu |
| --- | --- |
| `/` | Accueil |
| `/agence` | Manifeste, approche |
| `/expertise` | Stratégie, branding, audiovisuel, digital, social |
| `/travaux` | Grille de projets, filtre `?category=branding` |
| `/travaux/[slug]` | Étude de cas |
| `/notes` | Notes éditoriales |
| `/notes/[slug]` | Article |
| `/contact` | Formulaire, préremplissage `?service=strategy` |
| `/mentions-legales` | Mentions légales |
| `/confidentialite` | Politique de confidentialité |

Les anciens liens `#/…` sont redirigés côté client vers la route correspondante.

## Contenu et configuration

- `src/lib/site-config.ts` : e-mail, téléphone, WhatsApp, adresse, réseaux, URL du site. Les champs `[À CONFIGURER]` sont des valeurs de démonstration.
- `src/lib/content.ts` : services, projets, articles, textes d'interface FR/EN.
- `src/lib/routes.ts` : correspondance entre les vues historiques et les routes.
- `public/images/` : visuels du hero et des projets de démonstration.

Le contenu des projets est une démonstration. Remplacez-le avant de le présenter comme du travail réel.

## Formulaire de contact

`POST /api/contact` valide les champs avec Zod, limite à 3 requêtes par minute et par IP, utilise un honeypot, puis enregistre la demande dans SQLite. Les notifications e-mail ne sont pas branchées.

## Production

### Docker / Coolify

```bash
docker build -t phikra .
docker run -p 3000:3000 -v phikra-data:/data phikra
```

Le `Dockerfile` construit l'image standalone, applique le schéma Prisma et l'entrypoint copie la base vide dans `/data` au premier démarrage.

Coolify : utiliser le `Dockerfile`, exposer le port 3000 et monter un volume persistant sur `/data`.

### Build standalone en local (Linux/macOS)

```bash
npm run build
npm run start
```

`npm run build` copie les fichiers statiques dans `.next/standalone/` ; `npm run start` lance ce serveur.

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Développement sur le port 3000 (Unix) |
| `npm run build` | Build production + préparation standalone (Unix) |
| `npm run start` | Serveur standalone |
| `npm run lint` | ESLint |
| `npm run db:generate` | Génère le client Prisma |
| `npm run db:push` | Applique le schéma à SQLite |
| `npm run db:migrate` | Migration Prisma en développement |
| `npm run db:reset` | Réinitialise la base |

## Structure

```text
src/
  app/
    (site)/              # routes publiques + shell du site
    api/contact/         # formulaire
    layout.tsx           # HTML, polices, metadata, providers
    globals.css          # tokens et styles PHIKRA
    robots.ts, sitemap.ts
  components/
    pages/               # vues par route
    site/                # header, footer, motion, navigation
    ui/                  # Fluid Functionalism scroll-area
  hooks/                 # use-touch-primary (scroll-area touch fallback)
  lib/                   # contenu, routes, Prisma, config, cn, shape, omit
  stores/                # langue (Zustand)
  proxy.ts               # en-têtes de sécurité
prisma/schema.prisma
public/
scripts/
  prepare-standalone.mjs # copie static/public dans le standalone
  start-standalone.mjs   # lance le serveur standalone
```

## Sécurité

Les en-têtes (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy) sont définis dans `src/proxy.ts`. Le formulaire applique rate limiting, validation Zod, honeypot et sanitation.

## Licence

Contenu et identité PHIKRA. Les visuels de démonstration ne sont pas des références clients.
