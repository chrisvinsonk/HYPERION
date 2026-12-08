# Build Roadmap and Stage Gates

Use this file as the single source of truth for project status. Every stage is broken into verifiable tasks. Check a task off **only after** its verification command has been run and its output observed. A stage is `PASS` only when every task in it is complete and its stage gate passes.

## Status at a glance

| Stage | Title | Status | Gate |
|-------|-------|--------|------|
| 01 | Repository and runtime foundation | [x] DONE | Compose stack builds and health checks pass |
| 02 | Express API and PostgreSQL persistence | [x] DONE | CRUD and migrations verified against PostgreSQL |
| 03 | React application shell | [x] DONE | API-backed UI flows verified |
| 04 | Python intelligence service | [x] DONE | Authenticated Express-to-Python call verified |
| 05 | LLM connection management | [ ] PENDING | Encrypted config and endpoint/tool-call tests verified |
| 06 | MCP foundation | [ ] PENDING | Real MCP list_tools and call_tool verified |
| 07 | Linux simulator connector | [ ] PENDING | Seven read-only tools verified through MCP |
| 08 | Investigation engine | [ ] PENDING | Bounded tool loop with persisted evidence verified |
| 09 | Investigation UI and reports | [ ] PENDING | End-to-end investigation visible in UI |
| 10 | Hardening and MVP release | [ ] PENDING | Fresh clone and release checklist pass |
| 11 | Human-approved remediation (not MVP) | [ ] DEFERRED | Requires separate authorization |

## Stage 01 — Repository and runtime foundation — DONE

Goal: clean monorepo and reproducible containers.
Gate: Compose config validates; all app containers build; services become healthy; frontend served; API and Python health endpoints respond; DB accepts connection; no fake health checks.

- [x] **T01.01** Repository skeleton: `frontend/hyperion-ui`, `backend/hyperion-api`, `intelligence/hyperion-engine` directories
- [x] **T01.02** Root `docker-compose.yml`: PostgreSQL (named volume + healthcheck), API, engine, UI on internal bridge network
- [x] **T01.03** Frontend Dockerfile + React 19 + TypeScript + Vite dev server bound to `0.0.0.0`
- [x] **T01.04** Backend Dockerfile + Express 4 + TypeScript; `/health/live`, `/health/ready` (readiness runs `SELECT 1`)
- [x] **T01.05** Engine Dockerfile + FastAPI; `/health/live`, `/health/ready`
- [x] **T01.06** `.env.example` (placeholders only), `.gitignore`, root `README.md`
- [x] **T01.07** Lockfiles: `package-lock.json` (frontend + backend), `requirements.txt` (engine, fully pinned)
- [x] **T01.08** Non-root `USER hyperion` in all Dockerfiles; no privileged mode, no Docker socket, no host network; only API (3000) and UI (5173) ports published
- [x] **T01.09** Verification: `docker compose config`, `docker compose build`, `docker compose up -d`, `docker compose ps`, frontend HTML, API live/ready, engine live, DB `SELECT 1`
- [x] **T01.10** Commit pushed to `https://github.com/chrisvinsonk/HYPERION.git` (commit `2835ca4`)

Verification commands run:
- `docker compose config`
- `docker compose build`
- `docker compose up -d`
- `docker compose ps` — all services Up, postgres healthy
- `curl -fsS http://localhost:5173/` — frontend HTML
- `curl -fsS http://localhost:3001/health/live` — `{"status":"ok","service":"hyperion-api"}`
- `curl -fsS http://localhost:3001/health/ready` — `{"database":{"ok":1}}`
- `docker compose exec -T hyperion-engine python -c "..."` — engine live `200`
- `docker compose exec -T hyperion-api node -e "..."` — `DB SELECT 1: {"ok":1}`

## Stage 02 — Express API and PostgreSQL persistence — DONE

Goal: Express owns schema/migrations and CRUD conventions.
Gate: migrations work from empty DB; CRUD integration tests pass; validation and stable errors work; no secret values are returned; workspace scoping is tested.

- [x] **T02.01** Choose and document one query layer (raw `pg` driver); added to `backend/hyperion-api/package.json` with lockfile
- [x] **T02.02** Versioned migration system with a migration command (`npm run migrate`)
- [x] **T02.03** Migration: workspace bootstrap table for local MVP
- [x] **T02.04** Migration: LLM connection metadata table (secret columns present; plaintext never accepted/stored — encryption deferred to Stage 05, so API key not accepted)
- [x] **T02.05** Migration: MCP connection metadata table
- [x] **T02.06** Migration: incidents table
- [x] **T02.07** Express modules: routes, controllers, services, repositories, schemas
- [x] **T02.08** CRUD for LLM connection metadata (create/list/get/update/delete)
- [x] **T02.09** CRUD for MCP connection metadata (create/list/get/update/delete)
- [x] **T02.10** CRUD for incidents: create/list/get/update/delete
- [x] **T02.11** Stable error middleware + request/correlation ID
- [x] **T02.12** Pagination for list routes
- [x] **T02.13** Input validation using zod schema library
- [x] **T02.14** Integration tests against real PostgreSQL — 49/49 passing
- [x] **T02.15** Migration idempotency verified (schema_migrations table tracks applied migrations)
- [x] **T02.16** Invalid payload returns 400 with stable error shape; unknown ID returns 404
- [x] **T02.17** Workspace boundary tested in repository/service tests
- [x] **T02.18** JSON responses confirmed to contain no credential fields (no api_key returned)
- [x] **T02.19** Formatter, lint, `tsc --noEmit`, unit tests all pass
- [x] **T02.20** Updated `docs/DATA_MODEL.md` and `docs/API_CONTRACTS.md` to match implementation
- [x] **T02.21** Swagger/OpenAPI 3.0 docs at `/api-docs` and `/api-docs/swagger.json`
- [x] **T02.22** Custom non-default ports: PostgreSQL 15432, API 31000, Engine 8100, UI 51734

Verification commands run:
- `docker compose config` — validated
- `docker compose build` — all images built
- `docker compose up -d` — stack started
- `docker compose ps` — all services Up, postgres healthy
- `curl -fsS http://localhost:51734/` — frontend HTML
- `curl -fsS http://localhost:31000/health/live` — `{"status":"ok","service":"hyperion-api"}`
- `curl -fsS http://localhost:31000/health/ready` — `{"database":{"ok":1}}`
- `curl -fsS http://localhost:31000/api-docs/swagger.json` — OpenAPI 3.0 spec
- `curl -s http://localhost:31000/api-docs/` — Swagger UI returns 200
- `docker compose exec -T hyperion-api npx tsx __tests__/integration.test.ts` — 49/49 tests passed
- `docker compose exec -T hyperion-api node -e "..."` — `DB SELECT 1: {"ok":1}`

Dependencies: Stage 01 complete.

## Stage 03 — React application shell — DONE

Goal: functional app shell integrated with Express.
Gate: build/typecheck pass; UI loads from Compose; API-driven dashboard states work; no dead buttons or hardcoded success data.

- [x] **T03.01** React + TypeScript + Vite setup with React Router
- [x] **T03.02** Tailwind CSS v4 + terminal-inspired design system (tokens, Button, Input, Panel, Badge, Masthead), app layout/navigation
- [x] **T03.03** Typed API client + centralized error handling; `VITE_API_BASE_URL` env-configurable
- [x] **T03.04** Dashboard populated from Express API (counts, recent incidents, LLM/MCP summaries)
- [x] **T03.05** LLM Connections page scaffold
- [x] **T03.06** MCP Connections page scaffold
- [x] **T03.07** Incidents list page + create form
- [x] **T03.08** Loading, empty, error and success states on all data-driven screens
- [x] **T03.09** No secrets stored in `localStorage`/`sessionStorage`
- [x] **T03.10** Buttons work or are clearly disabled with explanation; no fake badges or fabricated metrics
- [x] **T03.11** Browser network requests reach Express over Compose (CORS configured)
- [x] **T03.12** Create incident in UI; confirms via API; redirects to list
- [x] **T03.13** Failed API request and loading state rendering verified
- [x] **T03.14** package install from lockfile; formatter/lint/typecheck/test/build all pass

Verification commands run:
- `docker compose config` — validated
- `docker compose build` — all images built
- `docker compose up -d` — stack started
- `docker compose ps` — all services Up, postgres healthy
- `curl -fsS http://localhost:51734/` — frontend HTML
- `curl -fsS http://localhost:31000/health/live` — `{"status":"ok","service":"hyperion-api"}`
- `curl -fsS http://localhost:31000/health/ready` — `{"database":{"ok":1}}`
- `curl -s http://localhost:31000/api-docs/` — Swagger UI returns 200
- `curl -s http://localhost:31000/api-docs/swagger.json` — OpenAPI 3.0 spec returns 200
- `docker compose exec -T hyperion-api npx tsx __tests__/integration.test.ts` — 49/49 tests passed
- `cd frontend/hyperion-ui && npx tsc --noEmit` — PASS
- `cd frontend/hyperion-ui && npm run build` — PASS (production bundle built)

Dependencies: Stage 02 complete.

## Stage 04 — Python intelligence service — DONE

Goal: Python service with typed internal API and service-token protection.
Gate: Express-to-Python call succeeds over Docker DNS; unauthorized internal request rejected; timeouts/errors normalized; unit/integration tests pass.

- [x] **T04.01** Python project managed by `pyproject.toml` + lockfile (`requirements.txt`)
- [x] **T04.02** FastAPI app with routers, Pydantic schemas, settings, structured logging
- [x] **T04.03** `/health/live`, `/health/ready` endpoints
- [x] **T04.04** Internal API authentication using shared token (`HYPERION_INTERNAL_API_TOKEN`)
- [x] **T04.05** Internal endpoint `/internal/v1/health`
- [x] **T04.06** Express-to-Python internal client with timeout and normalized errors
- [x] **T04.07** Request/correlation ID propagation middleware
- [x] **T04.08** Docker health checks for engine service
- [x] **T04.09** Unauthorized internal request returns 401/403; fail closed when token missing
- [x] **T04.10** Authorized request succeeds; Express calls Python over Docker service DNS
- [x] **T04.11** Python unavailable/timeout behavior handled (503 from API)
- [x] **T04.12** Logs contain request ID; token never logged
- [x] **T04.13** Python type checking and tests all pass
- [x] **T04.14** Swagger/OpenAPI docs at `/api-docs` and `/api-docs/openapi.json`

Verification commands run:
- `docker compose config` — validated
- `docker compose build` — all images built (including engine)
- `docker compose up -d` — stack started
- `docker compose ps` — all services Up, engine healthy
- `docker compose exec -T hyperion-engine python -c "..."` — engine `/health/live` returns 200
- `docker compose exec -T hyperion-engine python -c "..."` — engine `/health/ready` returns 200
- `docker compose exec -T hyperion-engine python -c "..."` — engine `/internal/v1/health` returns 401 with wrong token
- `docker compose exec -T hyperion-engine python -c "..."` — engine `/api-docs/` returns 200 (Swagger UI)
- `docker compose exec -T hyperion-engine python -c "..."` — engine `/api-docs/openapi.json` returns 200
- `curl -fsS http://localhost:31000/api/v1/internal/health` — `{"status":"ok","engine":{"status":"ok","service":"hyperion-engine"}}`
- `docker compose exec -T hyperion-api npx tsx __tests__/integration.test.ts` — 53/53 tests passed
- `cd backend/hyperion-api && npx tsc --noEmit` — PASS
- `cd frontend/hyperion-ui && npx tsc --noEmit` — PASS
- `cd frontend/hyperion-ui && npm run build` — PASS

Dependencies: Stage 01 complete (DB owned by Express; Python does not mutate DB).

## Stage 05 — LLM connection management — PENDING

Goal: CRUD and real OpenAI-compatible connection test.
Gate: encrypted persistence verified; key never returned; mocked tests pass; live smoke test run only when user supplies endpoint/key; tool-call compatibility explicitly tested.

- [ ] **T05.01** UI form: name, base URL, model ID, API key, timeout, optional custom headers
- [ ] **T05.02** Express CRUD endpoints for LLM connections
- [ ] **T05.03** Encrypt API key and custom secret headers at rest using authenticated encryption (`HYPERION_ENCRYPTION_KEY`)
- [ ] **T05.04** `hasApiKey` response only; never return plaintext key or ciphertext
- [ ] **T05.05** Store last test status/time (not secrets or raw secret-bearing errors)
- [ ] **T05.06** Default enabled connection per workspace (only one)
- [ ] **T05.07** Python adapter using OpenAI SDK with configurable `base_url`
- [ ] **T05.08** Internal test connection endpoint
- [ ] **T05.09** Internal test tool-calling endpoint
- [ ] **T05.10** Provider error normalization (timeout, auth failure, invalid URL, rate limit, malformed response)
- [ ] **T05.11** Validate base URL scheme; reject URL credentials embedded in URL
- [ ] **T05.12** Redact headers and API key from logs
- [ ] **T05.13** Never send provider secrets to frontend after initial submission
- [ ] **T05.14** Unit tests: encrypt/decrypt, tampered ciphertext rejection, missing key startup failure
- [ ] **T05.15** API tests assert response contains no API key/ciphertext
- [ ] **T05.16** Log-capture test asserts key absent
- [ ] **T05.17** Mocked tests: success, auth failure, timeout, rate limit, malformed response
- [ ] **T05.18** Mocked tool-calling test validates normalized tool call
- [ ] **T05.19** If user-supplied live endpoint credentials available, run one real test; report endpoint/model without exposing key. Otherwise mark live connectivity BLOCKED/NOT RUN
- [ ] **T05.20** UI create/test/default/update/delete flow verified

Dependencies: Stage 02 (LLM connection CRUD), Stage 04 (internal API).

## Stage 06 — MCP foundation — PENDING

Goal: MCP server/client, dynamic discovery and registry.
Gate: actual MCP protocol `list_tools` and `call_tool` pass; unknown tools rejected; cross-container Streamable HTTP test passes if server separated; no hardcoded model tool list.

- [ ] **T06.01** Official Python MCP SDK added to engine dependencies
- [ ] **T06.02** First-party MCP server module with lifecycle abstraction
- [ ] **T06.03** MCP client manager using Streamable HTTP transport
- [ ] **T06.04** Connection registration, connect/disconnect, health-check
- [ ] **T06.05** `list_tools` discovery through MCP client
- [ ] **T06.06** Persist discovered tool name, description, JSON schema through Express CRUD/internal contract
- [ ] **T06.07** Registry mapping: namespaced name -> connection ID + MCP tool name + input schema
- [ ] **T06.08** Convert MCP tools to OpenAI tool definitions
- [ ] **T06.09** Invoke a discovered tool via MCP client; normalize text/structured results
- [ ] **T06.10** Handle server disconnect and stale registry refresh
- [ ] **T06.11** Start actual MCP server and client; `list_tools` returns actual names/schema
- [ ] **T06.12** Call a test tool; assert actual output
- [ ] **T06.13** Invalid tool name rejected; invalid arguments rejected
- [ ] **T06.14** Server unavailable and timeout handling
- [ ] **T06.15** Tool name collision namespacing across two test servers
- [ ] **T06.16** Cross-container Streamable HTTP connectivity (if server in separate container)
- [ ] **T06.17** UI displays tools discovered from live MCP response, not hardcoded fixture list
- [ ] **T06.18** Unknown model-requested tool rejected; tool args validated against schema before invocation

Dependencies: Stage 02 (MCP connection metadata CRUD), Stage 04 (internal API).

## Stage 07 — Linux simulator connector — PENDING

Goal: deterministic simulated host and read-only tools.
Gate: all seven tools return typed results; invalid host/tool/args rejected; no arbitrary shell; fixture scenario reproducible.

- [ ] **T07.01** Simulator adapter with named target IDs
- [ ] **T07.02** Fixture scenario `sim-api-01-http-502`
- [ ] **T07.03** Synthetic host identity tool: `get_host_identity`
- [ ] **T07.04** CPU tool: `get_cpu_usage`
- [ ] **T07.05** Memory tool: `get_memory_usage`
- [ ] **T07.06** Disk tool: `get_disk_usage`
- [ ] **T07.07** Service status tool: `get_service_status`
- [ ] **T07.08** Recent service logs tool: `get_recent_service_logs`
- [ ] **T07.09** TCP port check tool: `check_tcp_port`
- [ ] **T07.10** Pydantic input/output schemas for all seven tools
- [ ] **T07.11** Tool metadata: descriptions, parameter constraints, read-only classification
- [ ] **T07.12** Simulator selection resolved server-side from configured inventory (no arbitrary model-provided host)
- [ ] **T07.13** Unit tests for every tool and output schema
- [ ] **T07.14** Integration test through MCP client/server for every tool
- [ ] **T07.15** Unknown target rejected; invalid service name/port/line count rejected
- [ ] **T07.16** Output size limit tested (log lines/bytes bounded)
- [ ] **T07.17** Scenario fixture deterministic across repeated runs
- [ ] **T07.18** Source search for `subprocess`, `os.system`, shell execution — none required for simulator
- [ ] **T07.19** Tool registry exposes only read-only tools; UI labels target as simulated

Dependencies: Stage 06 (MCP foundation).

## Stage 08 — Investigation engine — PENDING

Goal: bounded LLM tool-calling loop with evidence.
Gate: fake LLM integration scenario invokes MCP tools; live LLM smoke scenario when available; event sequence persisted; evidence references valid; turn/call/time limits enforced.

- [ ] **T08.01** Incident run endpoint (via Express internal API)
- [ ] **T08.02** Load selected LLM connection and MCP connection(s)
- [ ] **T08.03** Discover tools at investigation start or use safely refreshed registry
- [ ] **T08.04** Build model tool definitions dynamically from discovered registry
- [ ] **T08.05** Bounded tool-calling loop (8 model turns, 12 tool calls, 30s/tool, 5KB output/tool — configurable)
- [ ] **T08.06** Persist events via Express internal API: `investigation_started`, `plan`, `tool_call_requested`, `tool_call_started`, `tool_result`, `finding`, `final_report`, `error`, `investigation_completed`
- [ ] **T08.07** Store exact validated tool name/arguments and normalized bounded result
- [ ] **T08.08** Final report schema: summary, observed_facts, hypotheses, unknowns, recommendations, evidence_event_ids, confidence rationale
- [ ] **T08.09** Distinguish observation from inference; never claim host healthy unless a tool checked it
- [ ] **T08.10** Stop on limits, timeout, provider failure, or repeated identical tool calls
- [ ] **T08.11** Tool call must match current discovered registry; validate args against MCP schema and connector policy
- [ ] **T08.12** Tool output treated as untrusted
- [ ] **T08.13** Evidence event IDs must exist; no static/hardcoded final diagnosis
- [ ] **T08.14** Deterministic fake LLM integration test: multi-step investigation invoking actual MCP simulator tools
- [ ] **T08.15** Assert event ordering and persisted payloads
- [ ] **T08.16** Assert final report evidence IDs exist
- [ ] **T08.17** Assert unknown tool rejected; invalid arguments rejected
- [ ] **T08.18** Assert max turns/tool calls enforced; repeated tool call guard works
- [ ] **T08.19** Assert timeout/provider error yields failed/partial status, not success
- [ ] **T08.20** Run HTTP 502 scenario; verify diagnosis uses actual tool outputs
- [ ] **T08.21** Optional live LLM test only with configured endpoint; report separately from deterministic test

Dependencies: Stage 05 (LLM connection), Stage 06 (MCP registry), Stage 07 (simulator tools), Stage 04 (internal API).

## Stage 09 — Investigation UI, events and reports — PENDING

Goal: end-to-end user flow.
Gate: user creates incident; progress events appear; tool calls and outputs visible; final report rendered from persisted result; refresh preserves history; errors shown honestly.

- [ ] **T09.01** Create incident UI
- [ ] **T09.02** Select enabled LLM connection
- [ ] **T09.03** Select configured MCP connection(s)/target
- [ ] **T09.04** Start investigation
- [ ] **T09.05** SSE stream proxied through Express (or polling if SSE adds unjustified complexity; document choice)
- [ ] **T09.06** Timeline of investigation events from persisted backend records
- [ ] **T09.07** Tool cards: tool name, validated arguments, status, duration, bounded output
- [ ] **T09.08** Evidence panel
- [ ] **T09.09** Final report: facts, hypotheses, unknowns, recommendations, evidence links
- [ ] **T09.10** Incident/investigation history; refresh persistence
- [ ] **T09.11** Error/cancel states if cancellation implemented
- [ ] **T09.12** No secrets shown; simulated targets clearly identified; no fake progress events
- [ ] **T09.13** No green "resolved" status; diagnosis not presented as confirmed unless evidenced
- [ ] **T09.14** Full Compose E2E: configure test LLM/mock, connect Linux MCP, create incident, start investigation
- [ ] **T09.15** Verify real persisted event IDs appear in UI
- [ ] **T09.16** Refresh page; confirm history reloads
- [ ] **T09.17** Simulate Python/LLM failure; verify UI displays failure
- [ ] **T09.18** Verify no secret in browser network responses
- [ ] **T09.19** Verify tool output escaped/safely rendered; no HTML/script execution
- [ ] **T09.20** Test empty/loading/error states

Dependencies: Stage 08 (investigation engine), Stage 03 (UI shell).

## Stage 10 — Hardening and MVP release — PENDING

Goal: reproducible MVP release.
Gate: fresh-clone instructions followed; full test suite passes; Compose stack rebuilt from scratch without destructive data loss; security regression tests pass; known limitations documented.

- [ ] **T10.01** Full test suite with coverage reporting (unit/integration/contract/E2E)
- [ ] **T10.02** Dependency and container vulnerability checks (where tooling available)
- [ ] **T10.03** Non-root container review across all Dockerfiles
- [ ] **T10.04** Compose profiles or separate dev/prod Compose files
- [ ] **T10.05** Resource/time/output limits
- [ ] **T10.06** Structured logs and secret redaction
- [ ] **T10.07** Database backup/restore instructions
- [ ] **T10.08** Operational troubleshooting guide
- [ ] **T10.09** Architecture diagram and sequence diagrams
- [ ] **T10.10** Demo scenario instructions
- [ ] **T10.11** Release notes and known limitations
- [ ] **T10.12** Optional GitHub Actions CI for lint/typecheck/test/build
- [ ] **T10.13** Fresh clone procedure in clean directory; `.env.example` copied and populated only with test secrets
- [ ] **T10.14** `docker compose config` passes; build all images from clean state
- [ ] **T10.15** Start stack; verify all health checks
- [ ] **T10.16** Run all unit/integration/contract/E2E tests
- [ ] **T10.17** Run security regression tests
- [ ] **T10.18** Verify DB persistence after container restart; verify clean shutdown
- [ ] **T10.19** Verify no real secrets in Git history/current files (secret scanner if available)
- [ ] **T10.20** Verify no privileged mode, host network, Docker socket; only intended ports exposed
- [ ] **T10.21** Run simulator HTTP 502 scenario
- [ ] **T10.22** Review every feature claim against actual test evidence
- [ ] **T10.23** Release report: exact commit hash, environment/Docker version, commands run, test totals, skipped tests and why, live LLM status, MCP integration status, known limitations, features not implemented, MVP-only vs internal pilot suitability

Dependencies: All stages 01–09 complete.

## Stage 11 — Human-approved remediation (not MVP) — DEFERRED

Do not implement until read-only investigation is reliable and the product owner explicitly authorizes this stage.

- [ ] Separate action tools from observation tools
- [ ] Explicit action risk classification
- [ ] Server-side policy engine
- [ ] Approval records bound to exact action, target, parameters, expiry
- [ ] Authenticated approver identity and role
- [ ] Revalidate policy and target immediately before execution
- [ ] Idempotency keys and duplicate action prevention
- [ ] Precondition checks and maintenance window checks
- [ ] Audit trail with immutable/append-only storage strategy
- [ ] Post-action verification and rollback guidance
- [ ] Deny-by-default; no model can approve its own action

## Change control

Any stage that needs a contract or architecture change must:
1. Explain why current design is insufficient.
2. Update relevant docs/contracts (including this roadmap).
3. Add migration if schema changes.
4. Add tests.
5. Keep change limited to current stage.
6. Record decision in `docs/DECISIONS.md`.

## How to update status

Edit the checkboxes above (`[ ]` → `[x]`) only after running the task's verification command and observing the output. When all tasks in a stage are complete and its gate passes, update the "Status at a glance" table and record the commit hash in `docs/DECISIONS.md`.
