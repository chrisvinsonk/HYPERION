# Architecture Decision Log

## ADR-001 — Modular monolith
Status: Accepted
Use a single repository and coordinated release with distinct frontend, Express API, Python intelligence and PostgreSQL containers. Avoid microservices until independently scaling/deploying a component is justified.

## ADR-002 — Language responsibilities
Status: Accepted
React owns UI; Express owns CRUD and application persistence; Python owns LLM/MCP/intelligence. Avoid duplicated business logic.

## ADR-003 — OpenAI-compatible provider interface
Status: Accepted
Use configurable base URL/model/key through one adapter. Compatibility is tested, not assumed.

## ADR-004 — MCP as connector boundary
Status: Accepted
External system operations are exposed as MCP tools. Discover tool definitions dynamically and validate invocation server-side.

## ADR-005 — Read-only first
Status: Accepted
MVP exposes no mutating infrastructure tools. Remediation is a later, separately gated project phase.

## ADR-006 — PostgreSQL
Status: Accepted
Use PostgreSQL and versioned migrations from the beginning.

## ADR-007 — Bounded tool loop before LangGraph
Status: Accepted
Start with a simple explicit loop and persistent events. Adopt LangGraph when resumable branching/approval semantics require it; do not add framework complexity without a working baseline.
