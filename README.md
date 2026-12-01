# SnM Millwork Manufacturing Inc. website

"From Concept to Completion."

## Stack

Production site is a **Next.js 15** (App Router) TypeScript app with the Light Gallery theme ported from the HTML draft.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

## Routes

| Path | Page |
|---|---|
| `/` | Home (video hero) |
| `/home-slider` | Home (image slider) |
| `/projects` | Filterable project gallery |
| `/commercial` / `/residential` | Audience landings |
| `/services` / `/services/[slug]` | Services hub + 7 detail pages |
| `/about` | About |
| `/quote` | 5-step quote wizard |
| `/robots.txt` / `/sitemap.xml` | SEO |

## Environment

Copy `.env.example` to `.env.local`:

- `NEXT_PUBLIC_SITE_URL` — absolute origin for canonicals, Open Graph, sitemap
- `NEXT_PUBLIC_FORM_ENDPOINT` — Formspree (or compatible) URL; empty = demo success mode

## SEO / indexing

- Pages are **index, follow** by default
- `app/robots.ts` and `app/sitemap.ts` ship with the build
- Vercel no longer sends a site-wide `X-Robots-Tag: noindex` (removed from `vercel.json`)

## Folder structure

```text
app/           # App Router pages, robots, sitemap
components/    # layout, home, projects, quote, shared UI
content/       # typed copy and gallery data
hooks/         # scroll-fx, tilt, intro, reduced-motion
lib/           # SEO helpers
styles/        # globals.css (ported snm.css)
public/media/  # images and videos
design-draft/  # design archive (not served by Next)
studio-a7k2/   # previous static HTML preview (archive)
```

## Design archive

The original HTML draft and build pipeline remain in `design-draft/` and `studio-a7k2/` for reference. They are not part of the Next.js runtime.
