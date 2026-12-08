# Product Requirements

## 1. Product statement

HYPERION is a generic, self-hostable IT operations investigation platform. It lets an operator configure an LLM endpoint and connect external systems through independently managed MCP connectors. An investigation uses discovered tools to gather infrastructure evidence and produce a diagnosis.

A customer deployment supplies its own connectors and credentials. The product core remains company-neutral.

## 2. MVP users and jobs

Primary user: an engineer or operator investigating an application/infrastructure incident.

Primary job: "Given an incident description and configured infrastructure connectors, collect relevant evidence, explain likely causes, and show exactly which tools and outputs support the conclusion."

## 3. MVP user journeys

1. Start HYPERION with Docker Compose.
2. Open the web console.
3. Configure an OpenAI-compatible LLM endpoint.
4. Test and save the connection.
5. Configure/connect the Linux MCP server.
6. Discover available tools and show their schemas.
7. Submit an incident: "API is returning HTTP 502."
8. The engine plans a bounded investigation and invokes read-only tools.
9. Each tool call, arguments, timestamps, status and output are recorded.
10. The engine returns a diagnosis with references to evidence.
11. The UI displays progress, findings, tool calls and a final report.

## 4. MVP functional requirements

### LLM connections
- Create, read, update, delete provider configurations.
- Fields: display name, base URL, model ID, API key, optional custom headers, request timeout, enabled/default flags.
- API key encrypted at rest.
- API never returns plaintext API key; expose only `has_api_key`.
- Test endpoint and model response.
- Test tool-calling capability separately.
- Only one default enabled connection per workspace.
- Handle connection timeout, authentication error, invalid base URL, unsupported tool calling, rate limiting and malformed response.

### MCP connections
- Register a named MCP server with transport and endpoint/configuration.
- MVP transport: Streamable HTTP for container networking.
- Connect, list tools, disconnect and health-check.
- Persist connection metadata and discovered tool metadata.
- Do not store executable arbitrary command strings supplied by the UI.
- The Linux simulator server is a trusted first-party service in the Compose network.
- Validate every tool call against discovered schema and server/connector policy.

### Investigation
- Create an incident with title, description, optional severity and target connector.
- Start investigation asynchronously.
- Bounded number of LLM turns and tool calls.
- Tool execution sequential initially; parallel execution is a later optimization.
- Record event timeline.
- Include evidence IDs in diagnosis.
- Distinguish confirmed facts from hypotheses.
- Return "insufficient evidence" when evidence is inadequate.
- Never claim a host is healthy unless a tool checked it.

### Linux MVP tools (read-only)
- `get_cpu_usage`
- `get_memory_usage`
- `get_disk_usage`
- `get_service_status`
- `get_recent_service_logs`
- `check_tcp_port`
- `get_host_identity`

All tools operate only on configured simulator targets in MVP. No arbitrary host string, shell command, path traversal or unrestricted SSH target is accepted from the model.

### UI
- Dashboard with counts and recent incidents (only from database).
- LLM connections page.
- MCP connections page showing status and discovered tools.
- New investigation form.
- Investigation detail page with live/polled events, tool inputs/outputs, findings and final report.
- Clear labels for simulated infrastructure.
- Loading, empty, error and disconnected states.

## 5. Non-functional requirements

- Docker-first reproducibility.
- Typed API contracts.
- Structured logs with request/correlation IDs and secret redaction.
- Database migrations.
- Health/readiness endpoints.
- Request timeouts and bounded tool output.
- Tests for core behavior and security boundaries.
- No secrets in logs, browser storage or API responses.
- Accessibility basics and responsive UI.
- Graceful shutdown and connection cleanup.

## 6. Explicit exclusions

No autonomous remediation, production SSH, arbitrary shell, cloud APIs, GitHub connector, Grafana/Prometheus integration, alert ingestion, multi-tenancy administration, billing, vector search, predictive ML, Kubernetes or multi-agent architecture in MVP.
