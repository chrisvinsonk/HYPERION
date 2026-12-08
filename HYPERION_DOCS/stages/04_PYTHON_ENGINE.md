# Stage 04 — Python Intelligence Service Foundation

## Objective
Build the Python FastAPI service and secure internal API boundary.

## Scope
- Python project managed by `pyproject.toml` and lockfile.
- FastAPI app with routers, Pydantic schemas, settings and structured logging.
- `/health/live`, `/health/ready`.
- Internal API authentication using shared token.
- Express-to-Python internal client with timeout and normalized errors.
- Internal endpoint `/internal/v1/health`.
- Request/correlation ID propagation.
- Docker health checks.
- Unit and integration tests.

## Constraints
- No LLM/MCP implementation yet.
- Do not expose Python API publicly.
- Do not log internal token.
- Fail closed when internal token missing in non-test environment.

## Verification
- Python formatter/linter/type checker/tests.
- Unauthorized internal request returns 401/403.
- Authorized request succeeds.
- Express calls Python over Docker service DNS.
- Test Python unavailable/timeout behavior.
- Check logs contain request ID but no token.
- Compose health status verified.

## Acceptance criteria
Secure, tested internal service communication works. No LLM capability claimed.
