# HYPERION — Incremental Build Kit

A Docker-first, modular-monolith AI IT Operations platform. This kit is designed to be handed to OpenCode in small, verifiable stages.

## Product boundary

HYPERION is a generic product. A company (including LEAP India) may configure its own connectors, credentials, infrastructure inventory, policies, and model endpoint. Do not hardcode company-specific hostnames, repositories, credentials, topology, or business logic into the product.

## Architecture baseline

- Frontend: React + TypeScript + Vite
- CRUD/API backend: Node.js + Express + TypeScript
- Intelligence runtime: Python + FastAPI
- Agent orchestration: start with a deterministic tool-calling loop; introduce LangGraph only when a tested workflow needs durable branching/approval/resumption
- MCP: Python MCP SDK; Python engine initially hosts the MCP client and an independently testable MCP server module. Connector servers may later be split into separate containers.
- Database: PostgreSQL
- Runtime: Dockerfiles and Docker Compose; one command to start the development stack
- LLM: OpenAI-compatible Chat Completions endpoint with tool calling; configurable base URL, API key, model and optional headers
- First connector: simulated/restricted Linux diagnostics
- First product outcome: investigate a simulated HTTP 502 using real tool results and produce an evidence-backed report
- Initial actions: read-only. No arbitrary shell execution and no remediation in the first vertical slice.

## How to use this kit

1. Give OpenCode `stages/00_MASTER_AGENT_RULES.md` first.
2. Execute one stage prompt at a time, in numeric order.
3. Do not start a later stage until the current stage's verification checklist passes.
4. Require OpenCode to run the commands and tests. It must report actual outputs, not inferred success.
5. Commit after each passing stage.
6. Keep `docs/`, `contracts/`, `verification/` in the repository. They are the project source of truth.

## Stage sequence

| Stage | Outcome |
|---|---|
| 00 | Agent rules, truthfulness and delivery protocol |
| 01 | Repository skeleton and Docker Compose foundation |
| 02 | Express API, PostgreSQL, migrations and CRUD conventions |
| 03 | React application shell and API integration |
| 04 | Python intelligence service and internal API contract |
| 05 | LLM connection management and OpenAI-compatible tool-calling adapter |
| 06 | MCP server/client foundation, discovery and registry |
| 07 | Linux simulator and read-only Linux MCP tools |
| 08 | Investigation workflow and evidence-first tool loop |
| 09 | Investigation UI, event streaming and incident report |
| 10 | Hardening, test matrix, documentation and release gate |

## Non-goals for initial release

- No production server access.
- No company-specific connectors or topology.
- No autonomous remediation.
- No Kubernetes, Prometheus, Grafana, AWS, Azure, SAP or GitHub integrations yet.
- No multi-agent architecture.
- No vector database or RAG unless a later measured requirement justifies it.
- No arbitrary shell tool exposed to the model.
- No claims of production readiness based solely on a successful local demo.

## Definition of MVP complete

A fresh clone can run with Docker Compose; a user can configure and test an OpenAI-compatible LLM; the system can connect to a simulated Linux MCP server, discover tools dynamically, submit an HTTP 502 incident, invoke read-only diagnostics, persist tool-call evidence, and display a report. Automated tests verify the behavior. All limitations are documented.
