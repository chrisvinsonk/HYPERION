# Stage 01 — Repository and Docker Foundation

## Objective
Create a runnable modular-monolith skeleton with React/Vite, Express/TypeScript, Python/FastAPI and PostgreSQL.

## Read first
- `README.md`
- `stages/00_MASTER_AGENT_RULES.md`
- `docs/ARCHITECTURE.md`
- `contracts/ENVIRONMENT.md`

## Scope
Create:
- `frontend/hyperion-ui`
- `backend/hyperion-api`
- `intelligence/hyperion-engine`
- root `docker-compose.yml`
- Dockerfiles for all three application components
- PostgreSQL service with named volume and health check
- `.env.example`, `.gitignore`
- minimal liveness/readiness endpoints
- root README setup instructions

Use stable current compatible package versions and lockfiles. Do not guess package APIs; verify documentation/package versions when needed. Keep app code minimal but real.

## Required behavior
- Frontend is served by Vite in development.
- Express exposes `/health/live` and `/health/ready`.
- Python exposes `/health/live` and `/health/ready`.
- Express readiness checks PostgreSQL.
- Python readiness checks process/config only at this stage.
- Services communicate over Compose network DNS.
- Only UI/API ports are published for development; DB and engine remain internal unless needed for debugging and documented.
- Containers run as non-root where practical.
- No Docker socket, privileged mode or host networking.

## Verification
1. `docker compose config`
2. `docker compose build`
3. `docker compose up -d`
4. `docker compose ps` — verify actual status/health.
5. `curl -fsS http://localhost:5173/` — verify frontend HTML.
6. `curl -fsS http://localhost:3000/health/live`
7. `curl -fsS http://localhost:3000/health/ready`
8. `docker compose exec -T hyperion-engine python -c "import urllib.request; print(urllib.request.urlopen('http://localhost:8000/health/live').status)"` (adjust service/container naming and explain exact command).
9. Verify API can resolve DB service and perform `SELECT 1`.
10. Inspect Compose config for published ports, privileged mode, Docker socket mounts and root user configuration.

If Vite dev server is bound to 127.0.0.1 inside container, fix it to bind `0.0.0.0`.

## Acceptance criteria
- All services build and start.
- Frontend loads.
- API liveness/readiness pass.
- Python liveness/readiness pass.
- DB connectivity verified.
- README commands work.
- No fake health response.
- No future functionality implemented.

## Deliverables
Commit-ready source, lockfiles, Dockerfiles, Compose config, env example, setup docs and actual verification report.
