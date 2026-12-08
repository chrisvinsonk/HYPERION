# Initial Data Model

All primary keys are UUIDs. Timestamps are UTC. Include `workspace_id` where relevant even if MVP provisions one local workspace.

## Tables

### workspaces
- id UUID PK
- name TEXT NOT NULL
- created_at, updated_at TIMESTAMPTZ

### llm_connections
- id UUID PK
- workspace_id UUID FK
- name TEXT NOT NULL
- provider_type TEXT NOT NULL (initially `openai_compatible`)
- base_url TEXT NOT NULL
- model_id TEXT NOT NULL
- encrypted_api_key BYTEA/TEXT NOT NULL
- encrypted_custom_headers BYTEA/TEXT nullable (if custom headers supported)
- timeout_seconds INTEGER
- enabled BOOLEAN
- is_default BOOLEAN
- last_tested_at TIMESTAMPTZ nullable
- last_test_status TEXT nullable
- created_at, updated_at TIMESTAMPTZ

Never return encrypted fields or decrypted values in API responses.

### mcp_connections
- id UUID PK
- workspace_id UUID FK
- name TEXT NOT NULL
- connector_type TEXT NOT NULL
- transport TEXT NOT NULL
- endpoint TEXT nullable
- config_json JSONB (no secrets in plain JSON)
- enabled BOOLEAN
- status TEXT
- last_connected_at TIMESTAMPTZ nullable
- created_at, updated_at TIMESTAMPTZ

### mcp_tools
- id UUID PK
- mcp_connection_id UUID FK
- tool_name TEXT NOT NULL
- description TEXT
- input_schema JSONB NOT NULL
- discovered_at TIMESTAMPTZ
- UNIQUE(mcp_connection_id, tool_name)

### incidents
- id UUID PK
- workspace_id UUID FK
- title TEXT NOT NULL
- description TEXT NOT NULL
- severity TEXT
- status TEXT
- created_at, updated_at TIMESTAMPTZ

### investigations
- id UUID PK
- incident_id UUID FK
- status TEXT
- started_at, completed_at TIMESTAMPTZ nullable
- llm_connection_id UUID FK nullable
- summary JSONB nullable
- error_code TEXT nullable
- created_at TIMESTAMPTZ

### investigation_events
- id UUID PK
- investigation_id UUID FK
- sequence_number INTEGER
- event_type TEXT (plan, tool_call, tool_result, finding, status, error, final_report)
- payload_json JSONB
- created_at TIMESTAMPTZ
- UNIQUE(investigation_id, sequence_number)

### approvals
Reserved for later stage. Do not implement approval workflows in MVP. If table created, clearly mark unused and do not claim feature complete.

## Migration rules

- Use versioned migrations.
- No schema creation at API process startup except migration runner.
- Add indexes for workspace and foreign-key lookup paths.
- Foreign keys and delete behavior must be explicit.
- Do not cascade-delete incident evidence unintentionally.
- Include migration rollback where tool supports it, or document forward-only migration policy.
