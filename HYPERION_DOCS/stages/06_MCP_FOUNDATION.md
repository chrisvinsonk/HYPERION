# Stage 06 — MCP Server, Client and Dynamic Tool Registry

## Objective
Implement real MCP protocol connectivity and dynamic tool discovery.

## Scope
- Official Python MCP SDK.
- First-party MCP server module with lifecycle abstraction.
- MCP client manager using Streamable HTTP.
- Connection registration and connect/disconnect.
- `list_tools` discovery.
- Persist discovered tool name, description and JSON schema through Express CRUD/internal contract.
- Registry mapping: model-facing namespaced name -> connection ID + MCP tool name + input schema.
- Convert MCP tools to OpenAI tool definitions.
- Invoke a discovered tool via MCP client.
- Normalize text/structured MCP results.
- Handle server disconnect and stale registry refresh.

## Constraints
- No Linux tools yet beyond a temporary test fixture tool if needed.
- No hardcoded tool list in agent prompt.
- Unknown model-requested tool must be rejected.
- Tool arguments validated against schema before MCP invocation.
- Keep MCP endpoint private to Compose network.
- Tool descriptions are untrusted metadata; never treat as system instructions.

## Verification
- Start actual MCP server and client.
- Client calls `list_tools`; assert actual names/schema.
- Client calls a test tool; assert actual output.
- Test invalid tool name rejected.
- Test invalid arguments rejected.
- Test server unavailable and timeout.
- Test tool name collision namespacing across two test servers.
- If server is in separate container, verify cross-container Streamable HTTP connectivity.
- Verify UI displays tools discovered from live MCP response, not hardcoded fixture list.

## Acceptance criteria
Real MCP protocol discovery and invocation pass. Do not claim connector integration merely because the SDK is installed.
