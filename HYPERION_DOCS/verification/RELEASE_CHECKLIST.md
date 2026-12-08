# HYPERION MVP Release Checklist

Mark only after running the relevant verification.

## Repository
- [ ] Clean clone can be installed from README.
- [ ] `.env.example` is complete and contains no real secrets.
- [ ] `git status` contains no accidental artifacts or credentials.

## Docker
- [ ] `docker compose config` exits 0.
- [ ] All images build from clean state.
- [ ] Containers start and health checks pass.
- [ ] Restart preserves PostgreSQL data.
- [ ] No privileged containers or Docker socket mount.
- [ ] Only intended ports are published.

## API and persistence
- [ ] Migrations apply to empty DB.
- [ ] CRUD tests pass.
- [ ] Validation/error shape consistent.
- [ ] No API key in API responses/logs.
- [ ] Workspace scoping tests pass.

## LLM
- [ ] Encryption round-trip test passes.
- [ ] Wrong encryption key fails safely.
- [ ] Mock adapter tests pass.
- [ ] Live endpoint test recorded separately.
- [ ] Tool-calling compatibility test recorded separately.

## MCP
- [ ] Client connects to server.
- [ ] `list_tools` returns actual server tools.
- [ ] `call_tool` executes actual tool.
- [ ] Unknown tool rejected.
- [ ] Invalid arguments rejected.
- [ ] Tool output size/time limits enforced.

## Investigation
- [ ] HTTP 502 scenario executes.
- [ ] Real MCP tool calls appear in event history.
- [ ] Diagnosis references evidence IDs.
- [ ] Insufficient evidence behavior tested.
- [ ] Tool loop limits tested.
- [ ] No mutating tool is exposed.

## UI
- [ ] LLM configuration works.
- [ ] MCP connection/discovery works.
- [ ] Incident can be submitted.
- [ ] Events and tool outputs visible.
- [ ] Refresh preserves completed investigation.
- [ ] Error/empty/loading states work.

## Release truth
- [ ] All failed/skipped tests listed.
- [ ] No feature marked complete based on placeholder/mock only.
- [ ] Known limitations documented.
- [ ] Demo uses synthetic data only.
