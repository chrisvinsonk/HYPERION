# Build Roadmap and Stage Gates

## Stage 01 — Repository and runtime foundation
Goal: clean monorepo and reproducible containers.
Gate: Compose config validates; all app containers build; services become healthy; frontend served; API and Python health endpoints respond; DB accepts connection; no fake health checks.

## Stage 02 — Express and persistence
Goal: Express owns schema/migrations and CRUD conventions.
Gate: migrations work from empty DB; CRUD integration tests pass; validation and stable errors work; no secret values are returned; workspace scoping is tested.

## Stage 03 — React shell
Goal: functional app shell integrated with Express.
Gate: build/typecheck pass; UI loads from Compose; API-driven dashboard states work; no dead buttons or hardcoded success data.

## Stage 04 — Python engine
Goal: Python service with typed internal API and service-token protection.
Gate: Express-to-Python call succeeds over Docker DNS; unauthorized internal request rejected; timeouts/errors normalized; unit/integration tests pass.

## Stage 05 — LLM connections
Goal: CRUD and real OpenAI-compatible connection test.
Gate: encrypted persistence verified; key never returned; mocked tests pass; live smoke test run only when user supplies endpoint/key; tool-call compatibility explicitly tested.

## Stage 06 — MCP foundation
Goal: MCP server/client, dynamic discovery and registry.
Gate: actual MCP protocol list_tools and call_tool pass; unknown tools rejected; cross-container Streamable HTTP test passes if server separated; no hardcoded model tool list.

## Stage 07 — Linux simulator connector
Goal: deterministic simulated host and read-only tools.
Gate: all seven tools return typed results; invalid host/tool/args rejected; no arbitrary shell; fixture scenario reproducible.

## Stage 08 — Investigation engine
Goal: bounded LLM tool-calling loop with evidence.
Gate: fake LLM integration scenario invokes MCP tools; live LLM smoke scenario when available; event sequence persisted; evidence references valid; turn/call/time limits enforced.

## Stage 09 — Investigation UI and reports
Goal: end-to-end user flow.
Gate: user creates incident; progress events appear; tool calls and outputs visible; final report rendered from persisted result; refresh preserves history; errors shown honestly.

## Stage 10 — Release hardening
Goal: reproducible MVP release.
Gate: clean-clone instructions followed; full test suite passes; Compose stack rebuilt from scratch without destructive data loss; security regression tests pass; known limitations documented; no unimplemented feature represented as complete.

## Change control

Any stage that needs a contract or architecture change must:
1. Explain why current design is insufficient.
2. Update relevant docs/contracts.
3. Add migration if schema changes.
4. Add tests.
5. Keep change limited to current stage.
6. Record decision in `docs/DECISIONS.md`.
