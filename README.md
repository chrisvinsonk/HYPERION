# HYPERION — AI IT Operations Investigation Platform

HYPERION is a Docker-first, modular-monolith AI IT Operations platform. It lets an operator configure an LLM endpoint and connect external systems through independently managed MCP connectors. An investigation uses discovered tools to gather infrastructure evidence and produce a diagnosis — with every tool call, argument, timestamp, and output recorded so the conclusion is backed by evidence.

The first product outcome is investigating a simulated HTTP 502 using real tool results from a read-only Linux simulator, then producing an evidence-backed report.

## What it is

- **Frontend:** React + TypeScript + Vite — UI only; calls Express, nothing else.
- **Backend API:** Node.js + Express + TypeScript — owns CRUD, database access, connection metadata, incident records, and API orchestration.
- **Intelligence runtime:** Python + FastAPI — owns the LLM provider adapter, investigation orchestration, MCP client, tool registry, policy validation, and evidence normalization.
- **Database:** PostgreSQL — single application database; Express is the schema/migration owner.
- **Runtime:** Docker Compose — one command to start the development stack.

## Architecture

```
Browser ──┐
          ▼
     Express API (port 3000) ──┬── PostgreSQL (internal, port 5432)
          │                    │
          │                    └── (schema + CRUD owner)
          ▼
   Python FastAPI engine (port 8000, internal)
          │
          ├── LLM adapter ──> OpenAI-compatible endpoint (configured)
          ├── MCP client ──> MCP servers (Streamable HTTP, internal)
          └── Investigation loop ──> read-only simulator tools
```

**Key boundaries:**
- Browser → Express only. The UI never calls Python, PostgreSQL, MCP servers, or LLM providers directly.
- Express → Python over a private Docker network, protected by a shared service token.
- PostgreSQL and the engine are **not published** to the host; only the UI (5173) and API (3000) ports are exposed.
- Non-root containers; no Docker socket mount; no privileged mode; no host networking.

## Company neutrality

HYPERION is a generic product. A customer deployment supplies its own connectors, credentials, infrastructure inventory, policies, and model endpoint. Do not hardcode company-specific hostnames, repositories, credentials, topology, or business logic into the product.

## Quick start

1. Copy the environment example and fill in required secrets:

   ```sh
   cp .env.example .env
   # edit .env — replace REPLACE_ME placeholders with real values
   ```

2. Start the stack:

   ```sh
   docker compose up -d
   ```

3. Verify services:

   ```sh
   docker compose ps
   curl -fsS http://localhost:5173/          # frontend HTML
   curl -fsS http://localhost:3000/health/live
   curl -fsS http://localhost:3000/health/ready
   docker compose exec -T hyperion-engine python -c \
     "import urllib.request; print(urllib.request.urlopen('http://localhost:8000/health/live').status)"
   ```

4. Stop the stack:

   ```sh
   docker compose down
   ```

*(If host port 3000 is occupied on your machine, set `API_PORT` to a different value in `.env`; the Compose file maps `${API_PORT}:3000`.)*

## Repository layout

```
frontend/hyperion-ui    React + TypeScript + Vite UI
backend/hyperion-api    Express + TypeScript API + PostgreSQL
intelligence/hyperion-engine  Python + FastAPI intelligence runtime
docker-compose.yml      Compose stack (PostgreSQL, API, engine, UI)
.env.example            Placeholders for required secrets (copy to .env)
```

## Build process (stages)

HYPERION is built incrementally through OpenCode stages. Each stage has a verification gate; do not start a later stage until the current one passes.

| Stage | Title | Status |
|-------|-------|--------|
| 01 | Repository and runtime foundation | ✅ Done |
| 02 | Express API and PostgreSQL persistence | ⬜ Pending |
| 03 | React application shell | ⬜ Pending |
| 04 | Python intelligence service | ⬜ Pending |
| 05 | LLM connection management | ⬜ Pending |
| 06 | MCP foundation | ⬜ Pending |
| 07 | Linux simulator connector | ⬜ Pending |
| 08 | Investigation engine | ⬜ Pending |
| 09 | Investigation UI and reports | ⬜ Pending |
| 10 | Hardening and MVP release | ⬜ Pending |
| 11 | Human-approved remediation | ⬜ Deferred (not MVP) |

Detailed per-stage tasks and verification commands live in `HYPERION_DOCS/docs/ROADMAP.md`. Stage docs live in `HYPERION_DOCS/stages/`.

## Non-goals for MVP

- No production server access or autonomous remediation.
- No company-specific connectors or topology.
- No arbitrary shell tool exposed to the model.
- No Kubernetes, Prometheus, Grafana, AWS, Azure, SAP, or GitHub integrations.
- No multi-agent architecture or vector database unless a later requirement justifies it.

## License / conduct

See `HYPERION_DOCS/` for architecture, API contracts, data model, security model, test strategy, and product requirements.
