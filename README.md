# My Product Portfolio — UjjwalOS 2000

A Y2K desktop-OS portfolio for Ujjwal Kumar (Product Manager). Boot it up and
explore product case studies, side projects, a contact hub, and a database-backed
guestbook where visitors build their own retro profile cards.

Built by porting a Figma Make export (`Interactive Y2K Profile Builder`) into
Next.js, keeping the aesthetic and reusing its components.

## Stack

- **Next.js 16** (App Router, TypeScript) — every window is a URL-addressable route
- **motion** for animation, inline Y2K styling (Win98 bevels, VT323 / Press Start 2P)
- **Drizzle ORM** + **Neon** (Postgres) for the guestbook; **PGlite** locally
- **Vercel** for hosting

## Routes (desktop windows)

| Route | Window |
|-------|--------|
| `/` | Welcome / boot desktop |
| `/profile` | About me — bio, skills, experience |
| `/work`, `/work/[slug]` | Product case studies (MICE, Nexus Ops, Cafe Feedback, JobPilot, FY27 roadmap) |
| `/stuff` | Side projects & experiments |
| `/internet` | Contact & links hub |
| `/guestbook` | Build a Y2K profile card, pinned to the shared wall |
| `/bin` | Recycle Bin — deprecated-features graveyard (easter egg) |

## Editing content

All portfolio copy lives in `lib/content.ts` (profile, case studies, side projects,
links, bin items). Edit there — no component changes needed.

## Development

```bash
npm install
npm run db:migrate      # creates local ./.pglite and applies migrations
npm run dev             # http://localhost:3000
```

The guestbook falls back to a local PGlite DB when `DATABASE_URL` is unset.

### Guestbook data model

`guestbook_profiles` (see `db/schema.ts`). Ownership is per-browser: creating a card
issues a secret token stored in `localStorage`; only that token can delete the card
(the server stores only its sha256). Writes are rate-limited to 5/hour per IP hash.
Seeded filler cards (`lib/guestbook.ts`) keep the wall populated.

## Tests

```bash
npm run dev             # in one terminal
npx playwright test     # e2e: boot, open every window, guestbook publish/delete
npx tsx scripts/smoke-guestbook.ts   # DB-layer smoke test (throwaway PGlite)
```

## Deploy

Push to `main`; Vercel builds from the root `package.json`. Set `DATABASE_URL`
(Neon) in the Vercel project, run `npm run db:migrate` against it before first
deploy, and set `NEXT_PUBLIC_SITE_URL` for correct sitemap/OG URLs.

Assets live in `public/y2k/` (downscaled from the original Figma export).
