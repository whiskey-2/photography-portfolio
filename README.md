# Photography portfolio

Showcase site for a freelance photographer (nature, street, occasional sports). Built with Next.js + Decap CMS on Vercel. No shop, no mailing list, no client-proofing — just portfolio + contact form.

## Stack

- **Next.js 14** (App Router, TypeScript, no `src/` dir, `@/*` alias)
- **Tailwind CSS** with `@tailwindcss/typography`
- **Decap CMS** at `/admin` for browser-based shoot editing (markdown files in this repo)
- **Vercel + Next/Image** for on-demand AVIF/WebP conversion (JPEG source images, modern served bytes)
- **Formspree** for the contact form (zero backend)
- **yet-another-react-lightbox** for the fullscreen image viewer

## Day-one setup

Replace these placeholders before going live:

| Where | What | Replace with |
|---|---|---|
| `public/admin/config.yml` | `backend.repo: <user-name>/photo-portfolio` | Your GitHub `owner/repo` |
| `components/SiteHeader.tsx` | Wordmark text `"Photography"` | Your name or brand |
| `components/SiteFooter.tsx` | SVG `path` (the monogram) | Your initials as an SVG path |
| `app/layout.tsx` + `app/page.tsx` | `"Photography"` in metadata + hero headline | Your name + tagline |
| `public/og-default.jpg` | 1200×630 placeholder JPEG | A real JPEG from your camera (any size) |
| `public/portrait.jpg` | 800×1000 placeholder portrait | A real JPEG portrait (any size) |

### Local dev

```bash
npm install
cp .env.example .env.local   # fill the four secrets (see below)
npm run dev                  # http://localhost:3000
```

Node 18.18+ required (Next 14.2 supports Node 18.18; Node 20+ recommended on Vercel). `.nvmrc` pins `18`.

### Environment variables

Copy `.env.example` to `.env.local` and fill in:

```
GITHUB_CLIENT_ID          # GitHub OAuth App for /admin login
GITHUB_CLIENT_SECRET
NEXT_PUBLIC_FORMSPREE_ID  # Formspree form ID for /contact
NEXT_PUBLIC_SITE_URL      # origin, no trailing slash (http://localhost:3000 in dev)
```

#### GitHub OAuth App (for `/admin`)

1. Go to GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
2. Homepage URL: `http://localhost:3000` in dev, your production URL on Vercel.
3. Authorization callback URL: `http://localhost:3000/api/oauth/callback` (matching origin on Vercel).
4. Copy the Client ID and generate a Client Secret; paste into `.env.local`.
5. Without these, `/admin` will show a GitHub login error — expected at first run.

The OAuth proxy lives at `app/api/oauth/[...auth]/route.ts` (Vercel serverless). It handles `/api/oauth` (redirect to GitHub), `/api/oauth/callback` (exchange code for token), and `/api/oauth/logout`.

#### Formspree (for `/contact`)

1. Sign up at [formspree.io](https://formspree.io) (free tier: 50 submissions/month, no card).
2. Create a form; copy the form ID (the trailing path segment of the action URL).
3. Paste as `NEXT_PUBLIC_FORMSPREE_ID`.

The contact form posts directly to Formspree from the browser — Vercel serves 0 serverless invocations per submit. A honeypot field (`company`, hidden via `sr-only`) silently drops bot submissions while showing them a fake success message.

## Adding a shoot

1. Visit `/admin`, sign in with GitHub.
2. Click **New project**.
3. Fill the metadata: title, slug, date, location, category (`nature` / `street` / `sports`).
4. Upload JPEGs straight from your camera card into **Cover image** and **Gallery**. No resizing, no renaming, no conversion — drop them in any order.
5. Optionally toggle **Featured on home** — the first featured shoot's cover becomes the home hero (falls back to most-recent if none flagged).
6. Publish. Decap commits to `main`; Vercel auto-deploys within ~2 minutes.

The new shoot appears at `/projects/<slug>` and on the home featured strip. To swap the home hero, set `featured: true` on another shoot (the loader picks the first `featured: true` project; if multiple are flagged, the most recent wins).

### Image format

Drop JPEGs of any size from your camera. The framework converts them to AVIF/WebP at serve time via Vercel's on-demand edge transformer and caches each variant for a year. You will never need to convert, resize, or rename an image. Raw + HEIC uploads are not supported in v1; if you need them, add a build-time pre-commit hook with `heic-convert` + `sharp`.

## Editing the About page

Open `content/about.md` in any text editor, or edit via GitHub's web UI at `github.com/<you>/photo-portfolio/edit/main/content/about.md`. The frontmatter needs only `title:`; the body is markdown rendered as prose.

## Adding a category

Three changes, one per layer (this is the full list — search the codebase to confirm):

1. `lib/projects.ts` → the `Category` union type and the `CATEGORIES` array.
2. `public/admin/config.yml` → the `projects` collection's `category` widget `options` array, plus `view_filters`.
3. `app/projects/page.tsx` → the `isCategory` type guard.

## Deploy

Vercel auto-detects Next.js. On first deploy:

1. Push to `main` (or your default branch) on GitHub.
2. Import the repo into Vercel: `vercel.com/new`.
3. Set the same four env vars in **Project Settings → Environment Variables**.
4. (Optional) Add your custom domain under **Settings → Domains**.
5. Update the GitHub OAuth App's homepage + callback URLs to the production origin.

To force a deploy without a code change: `vercel --prod` from a CLI logged into Vercel.

## Backup / restore

The GitHub repo **is** the content backup. All shoots, metadata, and images live as markdown + JPEGs under `content/` and `public/uploads/`. Cloning the repo restores everything. Decap edits are commits you can revert.

## Motion & accessibility

- Hero `ken-burns` + `hero-in` fade-up, gallery tile fade-up with 40ms stagger across the first 12 tiles, link underline draw, footer monogram hover scale — all pure CSS, zero JS libraries.
- `prefers-reduced-motion: reduce` disables every animation. No ken-burns, no fade-up, no smooth-scroll, no hover-scale. Verify in Chrome DevTools → Rendering panel.
- Legacy browsers (no `animation-timeline: view()` support) get `components/RevealOnScrollFallback.tsx` — a single IntersectionObserver shim, < 0.5 KB gzipped, auto-skips on modern browsers.

## Performance budget

- Home page: **≤ 100 KB gzipped** page-bundle JS (framework runtime excluded). Hard cap.
- LCP ≤ 1.5s on warm visit, ≤ 2.0s cold on 4G — hero `priority` + `fetchPriority="high"`, `next/font` swap display.
- CLS = 0 — every `next/image` ships intrinsic `width`/`height` from `lib/image-sizes.ts` (build-time sharp `.metadata()`, read-only, never re-encodes the JPEG).
- Vercel Image Optimization free tier: 1000 source images/month, 100 GB bandwidth. Comfortable headroom at ~800 source images for ~40 shoots × 20 images. If you cross 1000 sources, upgrade to Vercel Pro ($20/mo) — no code changes.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `/admin` shows "Failed to load config" or a GitHub login error | Missing OAuth env. Confirm `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, and `NEXT_PUBLIC_SITE_URL` are set in `.env.local` (local) or Vercel project env (prod). Verify the OAuth App's callback URL is `<origin>/api/oauth/callback`. |
| Contact form submissions never arrive | Wrong `NEXT_PUBLIC_FORMSPREE_ID`. Sign in at formspree.io, copy the form ID from the form's integration page. |
| Images return 404 | Confirm the JPEG exists at `public/uploads/projects/<slug>/` and the frontmatter path matches. Decap writes paths like `/uploads/projects/<slug>/01.jpg`. |
| Build fails with `[projects] skipping <slug>` warning | Frontmatter is malformed: missing `title`, `cover`, or `gallery`; or `category` isn't one of `nature`/`street`/`sports`. The build still succeeds — the entry is dropped. |
| Lighthouse score dropped below 90 | Re-check `sizes` props on `next/image` (Step 8), confirm `priority` is only on the hero (Step 6), confirm no client component leaked into the home page. |
| A shoot's cover doesn't appear on the home hero | No project has `featured: true`. Set it on one shoot — the loader picks the most-recent `featured: true`. |

## Sample content

Three placeholder shoots ship under `content/projects/sample-{nature,street,sports}/` with placeholder JPEGs (sage/sand/olive solid backgrounds + the shoot's title). They live in `public/uploads/projects/sample-*/`. Delete or replace them via `/admin` before going live. The placeholders are generated by `scripts/make-placeholders.mjs` (idempotent — committed once, never regenerated).

## Project structure

```
app/
  layout.tsx              # root layout: fonts, design tokens, header/footer
  page.tsx                # home (hero + featured + category strip)
  about/page.tsx          # about page
  contact/page.tsx        # contact page (server)
  projects/page.tsx       # projects index with filtering
  projects/[slug]/page.tsx# project case study
  api/oauth/[...auth]/route.ts  # Decap GitHub OAuth proxy
  sitemap.ts / robots.ts # SEO
  not-found.tsx           # branded 404
components/
  SiteHeader / SiteFooter
  ProjectCard / ProjectHero / ProjectIntro / ProjectGallery / ContactCTA
  FilterBar               # client — URL syncs ?category=
  ContactForm             # client — honeypot + states
  RevealOnScrollFallback  # legacy-browser shim
lib/
  projects.ts             # single source of truth for project data
  image-sizes.ts          # build-time sharp .metadata() cache for zero-CLS
  about.ts / contact.ts
content/
  about.md
  projects/<slug>/index.md
public/
  admin/                  # Decap CMS shell (index.html + config.yml)
  uploads/projects/<slug>/  # camera JPEGs
  og-default.jpg / portrait.jpg  # replace before launch
scripts/
  make-placeholders.mjs   # generates sample shoots / OG / portrait
```

## License

Private to the site owner.
