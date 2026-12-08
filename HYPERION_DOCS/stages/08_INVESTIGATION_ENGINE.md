# Stage 08 — Evidence-first Investigation Engine

## Objective
Implement bounded tool-calling investigation against discovered MCP tools.

## Scope
- Incident run endpoint.
- Load selected LLM connection and MCP connection(s).
- Discover tools at investigation start or use a safely refreshed registry.
- Build model tool definitions dynamically.
- Bounded tool-calling loop.
- Persist events via Express internal API:
  - investigation_started
  - plan
  - tool_call_requested
  - tool_call_started
  - tool_result
  - finding
  - final_report
  - error
  - investigation_completed
- Store exact validated tool name/arguments and normalized bounded result.
- Final report schema: summary, observed_facts, hypotheses, unknowns, recommendations, evidence_event_ids, confidence rationale.
- Distinguish observation from inference.
- Stop on limits, timeout, provider failure or repeated identical tool calls.
- No remediation.

## Constraints
- Initial limits: 8 model turns, 12 tool calls, 30s/tool, 5KB output/tool (configurable).
- Tool call must match current discovered registry.
- Validate args against MCP schema and connector policy.
- Tool output untrusted.
- Evidence event IDs must exist.
- Do not invent a root cause.
- If model returns malformed or unsupported tool calls, record safe error and stop/retry within budget.
- Do not use static/hardcoded final diagnosis.

## Verification
- Deterministic fake LLM integration test drives a multi-step investigation and invokes actual MCP simulator tools.
- Assert event ordering and persisted payloads.
- Assert final report evidence IDs exist.
- Assert unknown tool rejected.
- Assert invalid arguments rejected.
- Assert max turns/tool calls enforced.
- Assert repeated tool call guard works.
- Assert timeout/provider error yields failed/partial status, not success.
- Run HTTP 502 scenario and verify diagnosis uses actual tool outputs.
- Optional live LLM test only with configured endpoint; report separately from deterministic test.

## Acceptance criteria
An investigation is genuinely driven by LLM tool-call responses (fake model for deterministic CI; live endpoint for manual smoke), tools execute through MCP, and report references persisted evidence. No remediation claimed.
