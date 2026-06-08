# Amgaa — Freelance Developer Site · Build Plan

> Modern, animated, bilingual (EN / MN) site to win freelance clients.
> **Decoupled architecture:** Next.js frontend  +  Spring Boot (Java 21) backend,
> following the `project_analysis.md` conventions (MyBatis, `t_*` tables,
> audit fields, `/web/*` endpoints, layered Controller→Service→Mapper→Model).

---

## 1. Goals

| Goal | Build implication |
|------|-------------------|
| Win freelance clients | Clear value prop, services, project proof, easy contact. |
| Prove full-stack skill | Real decoupled stack: Java/Spring backend + Next.js frontend. |
| Bilingual reach | English (international) + Mongolian (local). |
| Look modern | Dark theme, gradients, scroll/entrance animation. |

---

## 2. Architecture & Stack

```
intro-web/
├─ frontend/   → Next.js 15 (App Router, TS)   → calls backend over HTTP
└─ backend/    → Spring Boot 3 (Java 21, Maven) → REST /web/* , MySQL via MyBatis
```

### Frontend
| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Components | shadcn/ui (Radix) |
| Animation | Framer Motion |
| i18n | next-intl (`/en`, `/mn`) |
| HTTP | shared `apiFetch<T>()` wrapper → `NEXT_PUBLIC_API_BASE` (backend) |
| Hosting | Vercel |

### Backend (matches your real project conventions)
| Layer | Choice |
|-------|--------|
| Language / build | **Java 21**, **Maven** |
| Framework | **Spring Boot 3.3** (Web, Validation) |
| Persistence | **MyBatis** (XML mappers) + **MySQL** |
| Auth | JWT (admin login) |
| Conventions | `t_*` tables, audit fields, `del_yn` soft delete, `/web/*` routes |
| Layering | `Controller → Service → Mapper (interface + XML) → Model(+BaseModel)` |
| CORS | `CorsConfig` allows the frontend origin(s) |
| Hosting | Docker on a Linux VPS (your DevOps strength) |

---

## 3. Site Structure (frontend)

```
/[locale]
  ├─ Home: Hero · Services · Skills · Projects · Experience · Working style · Contact
  ├─ /projects            (filterable list, from backend)
  ├─ /projects/[slug]     (case study detail)
  └─ /admin               (JWT-protected: manage projects, read messages)
```

### Services (draft)
- Full-stack web apps (Next.js/React + Spring Boot/Node)
- RESTful API design & integration
- Database design & optimization (MySQL / PostgreSQL)
- DevOps: Docker, Linux, CI/CD (Jenkins, GitLab)
- Performance optimization & troubleshooting

---

## 4. Backend domain (following `t_*` + audit conventions)

| Table | Purpose |
|-------|---------|
| `t_project` | Portfolio projects (bilingual fields, stack, domain, urls) |
| `t_service` | Services offered (bilingual) |
| `t_contact` | Contact-form submissions (lead inbox) |
| `t_admin_user` | Admin login (JWT) |

**Audit fields on every table** (via `BaseModel`):
`created_at, created_by, modified_at, modified_by, del_yn`.

### REST endpoints (`/web/*`)
```
# Public (read)
GET   /web/project/list              ?keyword&domain&page&size&sort
GET   /web/project/{slug}
GET   /web/service/list
POST  /web/contact                   (create lead)  ← from contact form

# Admin (JWT)
POST  /web/auth/login                 → { token }
POST  /web/project                    create
PUT   /web/project/{seq}              update
DELETE/web/project/{seq}              soft delete (del_yn='Y')
GET   /web/contact/list               read leads
POST  /web/contact/{seq}/read         mark read
```

### Response envelope
All endpoints return a uniform `ApiResponse<T>` ( `{ success, code, message, data }` )
and lists use `PageResponse<T>` ( `{ content, page, size, totalElements, totalPages }` ).

---

## 5. Backend package layout

```
backend/
├─ pom.xml                              (Java 21, Spring Boot 3.3, MyBatis, MySQL, JWT, Lombok)
├─ Dockerfile
└─ src/main/
   ├─ java/com/amgaa/introweb/
   │  ├─ IntroWebApplication.java
   │  ├─ common/
   │  │  ├─ config/CorsConfig.java          ← CORS allow (frontend origins)
   │  │  ├─ config/MyBatisConfig.java
   │  │  ├─ model/BaseModel.java            ← audit fields + delYn
   │  │  ├─ dto/PageRequest.java
   │  │  ├─ dto/PageResponse.java
   │  │  ├─ dto/FilterCriteria.java
   │  │  ├─ dto/ApiResponse.java
   │  │  ├─ exception/BusinessException.java
   │  │  ├─ exception/ResourceNotFoundException.java
   │  │  ├─ exception/GlobalExceptionHandler.java
   │  │  ├─ security/JwtUtil.java
   │  │  └─ security/JwtAuthFilter.java
   │  └─ modules/
   │     ├─ project/  Controller · Service · Mapper · Model · Dto
   │     ├─ service/  Controller · Service · Mapper · Model
   │     ├─ contact/  Controller · Service · Mapper · Model
   │     └─ auth/     Controller · Service · Mapper · AdminUserModel
   └─ resources/
      ├─ application.yml
      ├─ mapper/ ProjectMapper.xml · ServiceMapper.xml · ContactMapper.xml · AuthMapper.xml
      └─ db/schema.sql                     ← DDL for all t_* tables
```

---

## 6. Frontend layout

```
frontend/
├─ package.json  next.config.ts  tailwind.config.ts  tsconfig.json
├─ .env.local.example     NEXT_PUBLIC_API_BASE=http://localhost:8080/web
├─ messages/ en.json · mn.json
└─ src/
   ├─ app/[locale]/ layout.tsx · page.tsx · projects/… · admin/…
   ├─ components/ sections/ · ui/ · shared/(LanguageSwitcher, ThemeToggle, MotionWrap)
   ├─ lib/ api.ts (apiFetch wrapper) · types.ts
   └─ i18n/ config
```

---

## 7. CORS (explicitly configured)

`backend/.../common/config/CorsConfig.java` allows the frontend dev + prod origins:
```
allowed-origins:  http://localhost:3000,  https://<your-domain>
allowed-methods:  GET,POST,PUT,DELETE,OPTIONS
allowed-headers:  *
allow-credentials: true
```
Origins are read from `application.yml` (`app.cors.allowed-origins`) so prod is config-only.

---

## 8. Build phases

| Phase | Output |
|-------|--------|
| **0** Scaffold | `backend/` + `frontend/` skeletons, CORS, DB schema, run locally. ← *(this step)* |
| **1** Static landing | Hero→Contact sections, animation, responsive. Shippable. |
| **2** Wire backend | `t_project`/`t_service`/`t_contact` CRUD + list; contact form → `t_contact`. |
| **3** Admin + JWT | login, manage projects, read leads. |
| **4** i18n + SEO | full MN, metadata/OG/sitemap, analytics, Lighthouse. |
| **5** Deploy | Frontend→Vercel, Backend→Docker on VPS, MySQL, domain. |

---

## 9. Content to gather (parallel)

- [ ] Tagline / one-liner
- [ ] Short bio (EN; I draft MN)
- [ ] Per project: title, summary, role, stack, result, live URL, screenshot
- [ ] Contact email for leads, GitHub/LinkedIn
- [ ] Domain name

---

## 10. Housekeeping / Security

- ✅ GitHub token revoked (was in `worked_projects.txt`).
- Keep `worked_projects.txt` / `Personality.xlsx` **out of git** (add to `.gitignore`).
- All secrets (DB password, JWT secret) in env / `application.yml` overrides — never committed.

---

## 11. Open questions

1. Domain name now or later?
2. Include the **ESFJ "working style"** section?
3. MySQL (matches your convention) — confirm, or Postgres?
4. Figma design pass first, or straight to code after scaffold?
</content>
</invoke>
