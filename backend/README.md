# intro-web backend (Spring Boot · Java 21 · MyBatis · MySQL)

Layered `Controller → Service → Mapper (interface + XML) → Model(+BaseModel)`,
`t_*` tables with audit fields + `del_yn` soft delete, `/web/*` REST routes,
uniform `ApiResponse` envelope, JWT-guarded admin under `/web/admin/**`, CORS configurable.

## Run locally

1. **Create the DB & tables** (also seeds an `admin` user):
   ```bash
   mysql -u root -p < src/main/resources/db/schema.sql
   ```
2. **Configure** via env (defaults in `application.yml`):
   | Var | Default | Notes |
   |-----|---------|-------|
   | `DB_HOST` / `DB_PORT` / `DB_NAME` | localhost / 3306 / introweb | |
   | `DB_USER` / `DB_PASSWORD` | root / root | |
   | `CORS_ORIGINS` | http://localhost:3000 | comma-separated frontend origins |
   | `JWT_SECRET` | (dev placeholder) | **set a 32+ char secret in prod** |
3. **Start:**
   ```bash
   mvn spring-boot:run
   ```
   API at `http://localhost:8080/web/...`

## Endpoints
| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| GET | /web/project/list | – | List projects (`keyword`,`domain`,`page`,`size`,`sort`) |
| GET | /web/project/{slug} | – | Project detail |
| GET | /web/service/list | – | Services offered |
| POST | /web/contact | – | Submit contact form |
| POST | /web/auth/login | – | Admin login → `{ token }` |
| POST/PUT/DELETE | /web/admin/project[/{seq}] | JWT | Manage projects |
| POST/PUT/DELETE | /web/admin/service[/{seq}] | JWT | Manage services |
| GET | /web/admin/contact/list | JWT | Read leads |
| POST | /web/admin/contact/{seq}/read | JWT | Mark lead read |

> Seeded admin: `admin` / `password` (placeholder hash) — **change before production**
> (generate a new hash with `AuthService.hash("yourpassword")`).

## CORS
Configured in `common/config/CorsConfig.java`, origins read from
`app.cors.allowed-origins` (env `CORS_ORIGINS`). Adjust for your deployed domain.

## Docker
```bash
docker build -t introweb-backend .
docker run -p 8080:8080 -e DB_HOST=host.docker.internal -e CORS_ORIGINS=https://yourdomain introweb-backend
```
