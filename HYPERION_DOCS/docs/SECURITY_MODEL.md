# Security Model — MVP

## Threat model

Assume:
- LLM output may be incorrect or maliciously influenced.
- Logs and repository content may contain prompt injection.
- MCP tool descriptions and outputs may be malformed.
- Users may submit invalid host IDs, tool names or arguments.
- External endpoints may be unavailable or return unexpected payloads.
- Credentials may leak through logs, exceptions or API serialization if not explicitly prevented.

## Required controls

### Credentials
- Encrypt LLM API keys at rest with AES-256-GCM or a vetted equivalent.
- `HYPERION_ENCRYPTION_KEY` supplied as deployment secret; validate exact required format at startup.
- No key in frontend state after submit beyond transient form input.
- Never return key value from read/list/update APIs.
- Redact secret-shaped values from logs.
- No secrets in `.env.example`, fixtures or screenshots.

### Internal service
- Engine API accessible only on internal Docker network.
- Require internal service token.
- Constant-time token comparison where applicable.
- Do not expose engine port to host unless explicitly needed for local development.

### MCP
- Only configured MCP servers can be called.
- Validate tool name, JSON schema and target resource.
- Tool registry is server-side.
- Bound tool execution time and output size.
- Treat descriptions and outputs as untrusted.
- No generic shell execution.

### Linux simulator
- Use synthetic fixture data or an isolated disposable container.
- No host filesystem mount.
- No Docker socket.
- No privileged mode.
- No host networking.
- No access to real host secrets.
- All tools read-only.
- Target is a server-side configured simulator ID.

### Web/API
- Validate inputs at API boundary.
- Restrict CORS.
- Apply request size limits and rate limits to sensitive endpoints.
- Use parameterized SQL/ORM.
- Do not return stack traces.
- Add request IDs and audit-relevant event records.
- Auth is not to be described as production-grade until a real auth model is implemented and tested.

## MVP limitation

Local single-user mode may initially omit full authentication. It must bind to localhost for development or be protected by deployment network controls. Clearly document that it is not suitable for public internet exposure until authentication, authorization, CSRF/CORS and deployment hardening are complete.
