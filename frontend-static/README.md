# intro-web frontend-static (Next.js · static export · GitHub Pages)

A **fully static** bilingual (EN / MN) version of the site — no backend, no SSR.
Content lives in `src/content/*.ts`; the contact form uses **Formspree** (with a
`mailto:` fallback). Deploys free to **GitHub Pages**.

## Why a separate project?
GitHub Pages serves static files only. This build uses `output: 'export'`, so it
has **no** API routes, Server Actions, SSR, or `next-intl` middleware. (The full
backend-driven version lives in `../frontend`.)

## Local dev
```bash
npm install
cp .env.local.example .env.local      # optional: set NEXT_PUBLIC_FORMSPREE_ID
npm run dev                            # http://localhost:3000  → open /en
```
> Locally leave `NEXT_PUBLIC_BASE_PATH` empty. At the root `/` you'll get the
> redirect page → `/en`.

## Build & preview the static output
```bash
npm run build        # generates ./out (static HTML/CSS/JS)
npx serve out        # preview
```

## Deploy to GitHub Pages
1. Push this repo to GitHub with the static project at `frontend-static/`.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. (Optional) **Settings → Secrets and variables → Actions → Variables**: add
   `FORMSPREE_ID` so the contact form posts to your form.
4. Push to `main`. The workflow `.github/workflows/deploy-pages.yml`:
   - sets `NEXT_PUBLIC_BASE_PATH=/<repo-name>` automatically,
   - builds the static export, and publishes it.
5. Site goes live at `https://<username>.github.io/<repo-name>/`.

## Editing content
- **Projects** → `src/content/projects.ts`
- **Services** → `src/content/services.ts`
- **UI strings** → `messages/en.json`, `messages/mn.json`

## Structure
```
src/
├─ app/
│  ├─ layout.tsx       pass-through root layout (so "/" has a layout)
│  ├─ page.tsx         root "/" → redirect to /en (works in dev & export)
│  └─ [locale]/        layout.tsx (<html lang>, setRequestLocale) · page.tsx
├─ components/         sections/ (Hero·Services·Projects·Contact) · shared/
├─ content/           projects.ts · services.ts      (edit these)
├─ i18n/              routing.ts · request.ts          (no middleware)
└─ lib/cn.ts
public/
├─ favicon.ico        also stops non-locale paths hitting the [locale] route
└─ .nojekyll
```

## Notes / limits
- No locale auto-detection (middleware can't run on a static host) — root `/`
  redirects to `/en`; users switch with the EN/MN toggle.
- The `/` redirect is JS-driven (Next `redirect()`); fine here since the site
  needs JS anyway. Unknown routes fall back to the generated `404.html`.
- Contact form is client-side (Formspree). Without an id it opens `mailto:`.
- `next/image` runs unoptimized (no image server).
