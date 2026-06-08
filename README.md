# intro-web

Amgaa's freelance developer site — **decoupled architecture**:

```
intro-web/
├─ frontend/          Next.js 15 — backend-driven (fetches the Spring Boot API)
├─ frontend-static/   Next.js 15 — STATIC export for GitHub Pages (no backend)
├─ backend/           Spring Boot 3 (Java 21, Maven, MyBatis, MySQL, JWT)
├─ docker-compose.yml (MySQL + backend, schema auto-loaded)
├─ .github/workflows/deploy-pages.yml  (auto-deploy frontend-static → Pages)
└─ PLAN.md            full build plan & phases
```

> **Two frontends, on purpose:** `frontend/` is the full backend-driven app
> (admin CMS, DB-backed content). `frontend-static/` is a self-contained static
> build that runs **free on GitHub Pages** — content in `src/content/*.ts`,
> contact via Formspree. Pick whichever you deploy; they share design & i18n.

- **Conventions** (backend): `t_*` tables, audit fields + `del_yn`, `/web/*` routes,
  layered `Controller → Service → Mapper(+XML) → Model(+BaseModel)`, `ApiResponse` envelope,
  JWT-guarded `/web/admin/**`, configurable CORS.
- **Bilingual**: English + Mongolian.

## Quick start

**Backend + DB (Docker):**
```bash
docker compose up -d db backend      # API → http://localhost:8080/web
```
…or run the backend locally — see [backend/README.md](backend/README.md).

**Frontend:**
```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev                          # → http://localhost:3000
```

The frontend has static fallbacks, so it renders even before the backend is seeded.

See **[PLAN.md](PLAN.md)** for the phased roadmap and **open questions**.
