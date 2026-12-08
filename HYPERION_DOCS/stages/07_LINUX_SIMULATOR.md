# Stage 07 — Linux Simulator and Read-only MCP Connector

## Objective
Create a safe, deterministic Linux-like target and expose real read-only MCP tools.

## Scope
- Simulator adapter with named target IDs.
- Fixture scenario `sim-api-01-http-502`.
- Synthetic host identity, CPU, memory, disk, service state, TCP port state and logs.
- Linux MCP tools:
  - `get_host_identity`
  - `get_cpu_usage`
  - `get_memory_usage`
  - `get_disk_usage`
  - `get_service_status`
  - `get_recent_service_logs`
  - `check_tcp_port`
- Pydantic input/output schemas.
- Tool metadata includes descriptions, parameter constraints and read-only classification.
- Simulator selection resolved server-side from configured inventory.

## Safety
- Do not execute shell commands.
- Do not mount host root filesystem.
- Do not access real host metrics.
- No arbitrary target hostname/IP from model.
- Bound log lines and bytes.
- No write/restart/delete tools.

## Verification
- Unit tests for every tool and output schema.
- Integration test through MCP client/server for every tool.
- Unknown target rejected.
- Invalid service name/port/line count rejected.
- Output size limit tested.
- Scenario fixture deterministic across repeated runs.
- Inspect tool registry: only read-only tools are exposed.
- Search source for `subprocess`, `os.system`, shell execution and explain any legitimate use; none should be required for simulator.

## Acceptance criteria
All seven tools execute through MCP and return simulator fixture data. UI labels target as simulated. No real server connection or remediation claimed.
