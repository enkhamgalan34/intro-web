# intro-web frontend (Next.js 15 · App Router · TS)

Bilingual (EN / MN) animated marketing site. Talks to the Spring Boot backend
over HTTP via `src/lib/api.ts` (`apiFetch`). Each data section has a static
fallback, so the site renders even before the backend is up.

## Setup
```bash
npm install
cp .env.local.example .env.local   # set NEXT_PUBLIC_API_BASE
npm run dev                         # http://localhost:3000  → redirects to /en
```

## Stack
- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS, Framer Motion (animation)
- next-intl (`/en`, `/mn`) — strings in `messages/*.json`

## Structure
```
src/
├─ app/[locale]/   layout.tsx · page.tsx          (localized routes)
├─ components/
│  ├─ sections/    Hero · Services · Projects · Contact
│  └─ shared/      Header · LanguageSwitcher · MotionWrap
├─ i18n/           routing.ts · request.ts
├─ lib/            api.ts (fetch wrapper) · types.ts · cn.ts
└─ middleware.ts   (next-intl locale routing)
```

## How it connects to the backend
- `Services` → `GET /web/service/list`
- `Projects` → `GET /web/project/list`
- `Contact`  → `POST /web/contact`
- Admin (phase 3) → `POST /web/auth/login`, `/web/admin/**` with `Authorization: Bearer`

## Next steps (per PLAN.md)
- Phase 2: replace fallbacks once the DB is seeded
- Phase 3: `/[locale]/admin` login + project manager + lead inbox
- Phase 4: SEO metadata, OG images, sitemap, analytics
