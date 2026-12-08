# Stage 09 — Investigation UI, Events and Reports

## Objective
Deliver the first complete user-facing incident investigation flow.

## Scope
- Create incident UI.
- Select enabled LLM connection.
- Select configured MCP connection(s)/target.
- Start investigation.
- SSE stream proxied through Express, or polling if SSE adds unjustified complexity; document choice.
- Timeline of investigation events.
- Tool cards show tool name, validated arguments, status, duration and bounded output.
- Evidence panel.
- Final report with facts, hypotheses, unknowns, recommendations and evidence links.
- Incident/investigation history and refresh persistence.
- Error/cancel states if cancellation is implemented.

## Constraints
- Do not show secrets.
- Clearly identify simulated targets.
- No fake progress events.
- UI must render persisted backend events.
- No green "resolved" status; investigation is not remediation.
- Do not call a diagnosis confirmed if only a hypothesis.

## Verification
- Full Compose E2E: configure test LLM/mock, connect Linux MCP, create incident, start investigation.
- Verify real persisted event IDs appear in UI.
- Refresh page and confirm history reloads.
- Simulate Python/LLM failure and verify UI displays failure.
- Verify no secret in browser network responses.
- Verify tool output is escaped/safely rendered; no HTML/script execution.
- Test empty/loading/error states.

## Acceptance criteria
A user can complete and inspect the entire HTTP 502 investigation in the UI. Reports and timeline derive from persisted records.
