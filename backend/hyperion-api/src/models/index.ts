export interface Workspace {
  id: string;
  name: string;
  slug: string;
  created_at: Date;
  updated_at: Date;
}

export interface CreateWorkspaceInput {
  name: string;
  slug: string;
}

export interface LLMConnection {
  id: string;
  workspace_id: string;
  display_name: string;
  base_url: string;
  model_id: string;
  request_timeout_ms: number;
  custom_headers: Record<string, string>;
  is_default: boolean;
  is_enabled: boolean;
  last_test_status: string | null;
  last_test_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreateLLMConnectionInput {
  workspace_id: string;
  display_name: string;
  base_url: string;
  model_id: string;
  request_timeout_ms?: number;
  custom_headers?: Record<string, string>;
  is_default?: boolean;
  is_enabled?: boolean;
}

export interface UpdateLLMConnectionInput {
  display_name?: string;
  base_url?: string;
  model_id?: string;
  request_timeout_ms?: number;
  custom_headers?: Record<string, string>;
  is_default?: boolean;
  is_enabled?: boolean;
}

export interface MCPConnection {
  id: string;
  workspace_id: string;
  display_name: string;
  transport: string;
  endpoint: string;
  config: Record<string, unknown>;
  status: string;
  last_health_check_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreateMCPConnectionInput {
  workspace_id: string;
  display_name: string;
  transport?: string;
  endpoint: string;
  config?: Record<string, unknown>;
}

export interface UpdateMCPConnectionInput {
  display_name?: string;
  endpoint?: string;
  config?: Record<string, unknown>;
  status?: string;
}

export interface Incident {
  id: string;
  workspace_id: string;
  title: string;
  description: string;
  severity: string;
  target_connector: string | null;
  status: string;
  created_at: Date;
  updated_at: Date;
}

export interface CreateIncidentInput {
  workspace_id: string;
  title: string;
  description: string;
  severity?: string;
  target_connector?: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
