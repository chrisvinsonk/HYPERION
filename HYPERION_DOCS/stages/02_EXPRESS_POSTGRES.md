# Stage 02 — Express API and PostgreSQL Persistence

## Objective
Implement the Express application structure, migrations, repositories/services and CRUD foundations.

## Read first
Master rules, architecture, data model, API contracts, security model.

## Scope
- TypeScript strict mode.
- Express modules/routes/controllers/services/repositories/schemas.
- PostgreSQL driver or one selected ORM/query layer; choose one and document.
- Versioned migrations and migration command.
- Workspace bootstrap for local MVP.
- CRUD for LLM connection metadata (secret encryption can be completed here or stage 05; never store plaintext; if encryption not yet implemented, do not accept/store API key).
- CRUD for MCP connection metadata.
- Incident create/list/get.
- Stable error middleware and request ID.
- Pagination for list routes.
- Input validation using one schema library.
- Integration tests using test database.

## Constraints
- Express is sole owner of CRUD and schema migrations.
- Python must not directly mutate DB.
- Do not add fake auth. Clearly document local single-user limitation.
- Do not return secret fields.
- No provider calls or MCP operations yet; those belong to later stages.

## Verification
- Run formatter, lint, `tsc --noEmit`, unit tests.
- Start clean PostgreSQL and apply migrations.
- Verify migration idempotency behavior or safe repeat behavior.
- Run API integration tests against real PostgreSQL.
- Use curl/http client to create, list, get, update and delete test records.
- Verify invalid payload returns 400 with stable error shape.
- Verify unknown ID returns 404.
- Verify workspace boundary in repository/service tests.
- Inspect JSON responses to confirm no credential fields are returned.

## Acceptance criteria
All CRUD routes and tests work against PostgreSQL; migration is reproducible; API contracts and docs match implementation. No LLM/MCP functionality claimed.
