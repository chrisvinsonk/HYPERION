-- Migration 002: Create LLM connection metadata table
-- NOTE: api_key is intentionally NOT stored here. Encrypted credential storage
-- is implemented in Stage 05. Until then, do not accept or store API keys.
CREATE TABLE IF NOT EXISTS llm_connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  display_name VARCHAR(255) NOT NULL,
  base_url VARCHAR(2048) NOT NULL,
  model_id VARCHAR(255) NOT NULL,
  request_timeout_ms INTEGER NOT NULL DEFAULT 30000,
  custom_headers JSONB NOT NULL DEFAULT '{}',
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  is_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  last_test_status VARCHAR(32),
  last_test_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_llm_connections_workspace_id ON llm_connections(workspace_id);
CREATE INDEX IF NOT EXISTS idx_llm_connections_default ON llm_connections(workspace_id, is_default) WHERE is_default;
