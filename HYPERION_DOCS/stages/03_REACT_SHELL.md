# Stage 03 — React Application Shell

## Objective
Create a usable, API-connected application shell.

## Scope
- React + TypeScript + Vite.
- Routing.
- Design system baseline using Tailwind and a consistent component library if selected.
- App layout/navigation.
- Dashboard populated from Express API, not hardcoded demo values.
- LLM Connections page scaffold.
- MCP Connections page scaffold.
- Incidents list and create form.
- Loading, empty, error and success states.
- Typed API client and centralized error handling.
- Environment-configurable API base URL.

## Constraints
- Browser calls Express only.
- No fake Connected badges or fabricated metrics.
- Buttons must work or be clearly disabled with explanation.
- Do not implement LLM/MCP operations before their backend stages.

## Verification
- package install from lockfile.
- formatter/lint/typecheck/test/build.
- Run UI in Compose.
- Verify browser network requests reach Express.
- Verify dashboard shows actual empty state from API.
- Create incident in UI; confirm it appears after refresh from API.
- Test failed API request and loading state.
- Confirm no secrets are stored in localStorage/sessionStorage.

## Acceptance criteria
The app is navigable and real CRUD-backed screens work. Integration placeholders are clearly marked as not connected.
