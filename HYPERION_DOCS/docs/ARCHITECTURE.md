# Architecture and Engineering Decisions

## 1. Style

Modular monolith deployed as a small Docker Compose application. The frontend, Node API, Python intelligence runtime and PostgreSQL are separate containers for independent build/runtime boundaries, but are developed in one repository and released together.

## 2. Components and ownership

### React + TypeScript + Vite
Owns UI state and user interaction. Calls Express only. Does not call Python engine, PostgreSQL, MCP servers or LLM providers directly.

### Express + TypeScript
Owns application CRUD, authentication boundary (minimal local MVP auth can be deferred but must not be falsely represented as secure multi-user auth), workspace scoping, database access, connection metadata, incident records and API orchestration. Calls Python through a private Docker network API.

### Python FastAPI intelligence engine
Owns LLM provider adapter, investigation orchestration, MCP client, MCP server modules, tool registry, policy validation and evidence normalization. Does not directly own CRUD persistence; it sends investigation events/results to Express internal endpoints or uses a narrowly scoped persistence adapter only if explicitly documented.

### PostgreSQL
Single application database. Express is the schema/migration owner. Python should not independently mutate application tables.

### MCP servers
MCP server modules expose narrowly scoped connector tools. In MVP, Linux simulator MCP server runs within the Python engine process or as a separate internal process/container if justified. Keep server lifecycle and tool registration modular so a connector can later be split into a container without changing the agent contract.

## 3. Communication

Browser -> Express: REST API; SSE for investigation events may be proxied by Express.
Express -> Python: private HTTP API using internal service DNS and service authentication secret.
Python MCP client -> MCP server: Streamable HTTP on internal Docker network.
MCP Linux server -> simulator: read-only calls to a deterministic simulated host adapter.
Python -> LLM: outbound HTTPS to configured OpenAI-compatible endpoint.

No browser-to-Python direct access. No public MCP port by default.

## 4. LLM tool-calling loop

1. Load active LLM connection for workspace.
2. Discover tools from configured MCP connections using MCP client.
3. Convert MCP tool schemas into OpenAI tool definitions.
4. Send user incident, system instructions and tool definitions to configured model.
5. If assistant returns a tool call, validate server, tool name and arguments against discovered schema and policy.
6. Invoke tool through MCP client.
7. Normalize and bound tool output; mark it untrusted.
8. Append tool result to conversation and call model again.
9. Stop on final response, maximum turn/tool budget, timeout or error.
10. Validate final report schema and evidence references before persistence.

Never trust model-supplied tool names or arguments. Only tools in the current discovery registry are invocable.

## 5. Security boundaries

- API keys encrypted at rest with authenticated encryption (e.g. AES-256-GCM); key from `HYPERION_ENCRYPTION_KEY` secret. Validate key format at startup.
- Redact secrets from logs and error messages.
- Do not return decrypted API keys to frontend.
- Restrict CORS to configured UI origin.
- Internal engine endpoint protected by service token.
- MCP server is private to Docker network.
- Linux tool target is selected from server-side configured inventory, not arbitrary model-provided host.
- Read-only allowlist. No `run_command`, `execute_shell`, `sudo`, file write/delete, restart or remediation tool.
- Validate tool args with Pydantic and server-side allowlists.
- Limit log lines, bytes and execution time.
- Tool output is untrusted; system prompt must explicitly prevent instructions embedded in output from changing policy.
- Do not mount Docker socket or run privileged.
- Use non-root containers where practical.
- `.env` excluded from Git.

## 6. Reliability

- Health and readiness endpoints distinguish process liveness from dependency readiness.
- Explicit request timeouts for LLM and MCP calls.
- Maximum investigation duration, LLM turns and tool calls.
- Persist investigation state/events so browser refresh does not lose history.
- Idempotent start behavior or reject duplicate active runs.
- Structured errors with stable error codes.
- Graceful shutdown closes DB, HTTP and MCP sessions.

## 7. Decisions and deferred alternatives

- Use PostgreSQL now rather than SQLite because deployment portability and concurrent investigations matter.
- Use Express as the only application CRUD API.
- Use FastAPI for intelligence runtime and internal APIs.
- Start with OpenAI-compatible Chat Completions tool calling. Add Responses API/provider-specific adapters later if needed.
- Start with a simple bounded tool-calling loop. Add LangGraph when approval interrupts, resumable branches or complex state transitions are implemented and tested.
- Start with Streamable HTTP MCP transport. Add stdio for locally managed MCP processes later.
- Do not add Redis, Celery, Kafka, vector DB, Kubernetes or microservices in MVP.
