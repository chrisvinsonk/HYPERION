# Test and Verification Strategy

## Test pyramid

1. Unit: validators, encryption/decryption, adapters, tool mapping, event schemas.
2. Integration: Express/PostgreSQL, Python API, MCP client/server, LLM adapter mocked.
3. Contract: public API schemas and internal API schemas.
4. End-to-end: Compose stack + simulator + deterministic fake LLM; separately, optional live LLM smoke test.
5. Security regression: secret redaction, unknown tool rejection, host allowlist, argument validation, output limits, prompt injection in tool output.

## Required test distinctions

- Mocked LLM test proves adapter logic only, not provider connectivity.
- Live LLM test proves one configured endpoint/model request only, not all OpenAI-compatible providers.
- MCP unit test does not prove cross-container MCP connectivity.
- Simulator test does not prove real SSH connectivity.
- Docker build does not prove the app works at runtime.
- Health endpoint does not prove end-to-end investigation works.

## Required scenario

Seed simulated host `sim-api-01` with:
- Nginx status: running
- API service: stopped
- Port 8000: closed
- Disk: 42% used
- CPU: normal
- Memory: normal
- Nginx access/error logs indicating upstream connection failure
- API service log fixture indicating deliberate startup error

Expected investigation:
- Detect Nginx running.
- Detect API service stopped.
- Detect port 8000 unavailable.
- Inspect relevant logs.
- Diagnosis identifies API process unavailable as observed fact.
- Startup error is reported as evidence, not automatically assumed to be the only root cause.
- Final response references event IDs.
- No remediation tool is invoked.

## Acceptance evidence

For each stage save:
- Exact commands run.
- Exit codes.
- Test summary from actual runner output.
- Docker Compose config output where relevant.
- HTTP request/response examples with secrets redacted.
- Known limitations.
- Git diff summary.

Never commit real secrets or sensitive environment output.
