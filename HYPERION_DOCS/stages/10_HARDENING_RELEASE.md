# Stage 10 — Hardening and MVP Release

## Objective
Make the MVP reproducible, testable and honestly documented.

## Scope
- Full test suite and coverage reporting.
- Dependency and container vulnerability checks where tooling available.
- Non-root container review.
- Compose profiles or separate dev/prod Compose files.
- Resource/time/output limits.
- Structured logs and redaction.
- Database backup/restore instructions.
- Operational troubleshooting guide.
- Architecture diagram and sequence diagrams.
- Demo scenario instructions.
- Release notes and known limitations.
- Optional GitHub Actions CI for lint/typecheck/test/build.

## Verification
- Fresh clone procedure followed in clean directory.
- `.env.example` copied and populated only with test secrets.
- `docker compose config` passes.
- Build all images from clean state.
- Start stack and verify all health checks.
- Run all unit/integration/contract/E2E tests.
- Run security regression tests.
- Verify DB persistence after container restart.
- Verify clean shutdown.
- Verify no real secrets in Git history/current files (use secret scanner if available).
- Verify no privileged mode, host network or Docker socket.
- Verify only intended ports exposed.
- Run simulator HTTP 502 scenario.
- Review every feature claim against actual test evidence.

## Release report must state
- Exact commit hash.
- Environment and Docker version.
- Commands run.
- Test totals from runner output.
- Tests skipped and why.
- Live LLM endpoint test status.
- MCP integration test status.
- Known limitations.
- Features explicitly not implemented.
- Whether the build is local MVP only or suitable for a restricted internal pilot.

## Acceptance criteria
Fresh-clone reproducibility and all required tests pass. Do not describe MVP as production-ready or autonomous SRE.
