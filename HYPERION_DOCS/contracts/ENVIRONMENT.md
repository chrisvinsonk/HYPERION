# Environment Variable Contract

The implementation must update this document whenever variables change.

## Root / Compose
- `COMPOSE_PROJECT_NAME=hyperion`
- `POSTGRES_DB=hyperion`
- `POSTGRES_USER=hyperion`
- `POSTGRES_PASSWORD` — required secret, no default in production
- `DATABASE_URL` — constructed for API service
- `HYPERION_ENCRYPTION_KEY` — required secret for credential encryption
- `HYPERION_INTERNAL_API_TOKEN` — required random secret for Express/Python
- `API_PORT=3000`
- `ENGINE_PORT=8000`
- `UI_PORT=5173`
- `UI_ORIGIN=http://localhost:5173`

## Rules
- `.env.example` contains placeholders only.
- `.env` is gitignored.
- Production Compose must not silently use development defaults.
- Fail fast if required secrets are absent or malformed.
- Do not print secret values at startup.
- Document which service consumes each variable.
