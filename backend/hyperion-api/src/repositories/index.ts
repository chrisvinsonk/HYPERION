import { Pool } from 'pg';
import {
  Workspace,
  CreateWorkspaceInput,
  LLMConnection,
  CreateLLMConnectionInput,
  UpdateLLMConnectionInput,
  MCPConnection,
  CreateMCPConnectionInput,
  UpdateMCPConnectionInput,
  Incident,
  CreateIncidentInput,
  PaginatedResult,
} from '../models';

function toCamel<T extends Record<string, unknown>>(row: T): T {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(row)) {
    const camelKey = key.replace(/_([a-z])/g, (_, char) => char.toUpperCase());
    result[camelKey] = value;
  }
  return result as T;
}

export class WorkspaceRepository {
  constructor(private readonly pool: Pool) {}

  async create(input: CreateWorkspaceInput): Promise<Workspace> {
    const result = await this.pool.query(
      `INSERT INTO workspaces (name, slug)
       VALUES ($1, $2)
       RETURNING id, name, slug, created_at, updated_at`,
      [input.name, input.slug]
    );
    return toCamel(result.rows[0]);
  }

  async list(): Promise<Workspace[]> {
    const result = await this.pool.query(
      `SELECT id, name, slug, created_at, updated_at
       FROM workspaces
       ORDER BY created_at DESC`
    );
    return result.rows.map(toCamel);
  }

  async getById(id: string): Promise<Workspace | null> {
    const result = await this.pool.query(
      `SELECT id, name, slug, created_at, updated_at
       FROM workspaces
       WHERE id = $1`,
      [id]
    );
    if (result.rows.length === 0) return null;
    return toCamel(result.rows[0]);
  }

  async getBySlug(slug: string): Promise<Workspace | null> {
    const result = await this.pool.query(
      `SELECT id, name, slug, created_at, updated_at
       FROM workspaces
       WHERE slug = $1`,
      [slug]
    );
    if (result.rows.length === 0) return null;
    return toCamel(result.rows[0]);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.pool.query(
      `DELETE FROM workspaces WHERE id = $1`,
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  }
}

export class LLMConnectionRepository {
  constructor(private readonly pool: Pool) {}

  async create(input: CreateLLMConnectionInput): Promise<LLMConnection> {
    // Ensure only one default per workspace.
    if (input.is_default) {
      await this.pool.query(
        `UPDATE llm_connections SET is_default = FALSE, updated_at = NOW()
         WHERE workspace_id = $1 AND is_default = TRUE`,
        [input.workspace_id]
      );
    }
    const result = await this.pool.query(
      `INSERT INTO llm_connections
         (workspace_id, display_name, base_url, model_id, request_timeout_ms, custom_headers, is_default, is_enabled)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, workspace_id, display_name, base_url, model_id,
                 request_timeout_ms, custom_headers, is_default, is_enabled,
                 last_test_status, last_test_at, created_at, updated_at`,
      [
        input.workspace_id,
        input.display_name,
        input.base_url,
        input.model_id,
        input.request_timeout_ms ?? 30000,
        JSON.stringify(input.custom_headers ?? {}),
        input.is_default ?? false,
        input.is_enabled ?? true,
      ]
    );
    return toCamel(result.rows[0]);
  }

  async listByWorkspace(workspaceId: string): Promise<LLMConnection[]> {
    const result = await this.pool.query(
      `SELECT id, workspace_id, display_name, base_url, model_id,
                 request_timeout_ms, custom_headers, is_default, is_enabled,
                 last_test_status, last_test_at, created_at, updated_at
       FROM llm_connections
       WHERE workspace_id = $1
       ORDER BY is_default DESC, created_at DESC`,
      [workspaceId]
    );
    return result.rows.map(toCamel);
  }

  async getById(id: string): Promise<LLMConnection | null> {
    const result = await this.pool.query(
      `SELECT id, workspace_id, display_name, base_url, model_id,
                 request_timeout_ms, custom_headers, is_default, is_enabled,
                 last_test_status, last_test_at, created_at, updated_at
       FROM llm_connections
       WHERE id = $1`,
      [id]
    );
    if (result.rows.length === 0) return null;
    return toCamel(result.rows[0]);
  }

  async update(id: string, input: UpdateLLMConnectionInput): Promise<LLMConnection | null> {
    const sets: string[] = [];
    const values: unknown[] = [];
    let i = 1;

    if (input.display_name !== undefined) {
      sets.push(`display_name = $${i++}`); values.push(input.display_name);
    }
    if (input.base_url !== undefined) {
      sets.push(`base_url = $${i++}`); values.push(input.base_url);
    }
    if (input.model_id !== undefined) {
      sets.push(`model_id = $${i++}`); values.push(input.model_id);
    }
    if (input.request_timeout_ms !== undefined) {
      sets.push(`request_timeout_ms = $${i++}`); values.push(input.request_timeout_ms);
    }
    if (input.custom_headers !== undefined) {
      sets.push(`custom_headers = $${i++}`); values.push(JSON.stringify(input.custom_headers));
    }
    if (input.is_default !== undefined) {
      sets.push(`is_default = $${i++}`); values.push(input.is_default);
      if (input.is_default) {
        await this.pool.query(
          `UPDATE llm_connections SET is_default = FALSE, updated_at = NOW()
           WHERE workspace_id = (SELECT workspace_id FROM llm_connections WHERE id = $${i})
           AND id != $${i} AND is_default = TRUE`,
          [id]
        );
      }
    }
    if (input.is_enabled !== undefined) {
      sets.push(`is_enabled = $${i++}`); values.push(input.is_enabled);
    }

    if (sets.length === 0) return this.getById(id);

    sets.push(`updated_at = NOW()`);
    values.push(id);

    const result = await this.pool.query(
      `UPDATE llm_connections
       SET ${sets.join(', ')}
       WHERE id = $${i}
       RETURNING id, workspace_id, display_name, base_url, model_id,
                 request_timeout_ms, custom_headers, is_default, is_enabled,
                 last_test_status, last_test_at, created_at, updated_at`,
      values
    );
    if (result.rows.length === 0) return null;
    return toCamel(result.rows[0]);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.pool.query(
      `DELETE FROM llm_connections WHERE id = $1`,
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  }
}

export class MCPConnectionRepository {
  constructor(private readonly pool: Pool) {}

  async create(input: CreateMCPConnectionInput): Promise<MCPConnection> {
    const result = await this.pool.query(
      `INSERT INTO mcp_connections
         (workspace_id, display_name, transport, endpoint, config)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, workspace_id, display_name, transport, endpoint,
                 config, status, last_health_check_at, created_at, updated_at`,
      [
        input.workspace_id,
        input.display_name,
        input.transport ?? 'streamable_http',
        input.endpoint,
        JSON.stringify(input.config ?? {}),
      ]
    );
    return toCamel(result.rows[0]);
  }

  async listByWorkspace(workspaceId: string): Promise<MCPConnection[]> {
    const result = await this.pool.query(
      `SELECT id, workspace_id, display_name, transport, endpoint,
                 config, status, last_health_check_at, created_at, updated_at
       FROM mcp_connections
       WHERE workspace_id = $1
       ORDER BY created_at DESC`,
      [workspaceId]
    );
    return result.rows.map(toCamel);
  }

  async getById(id: string): Promise<MCPConnection | null> {
    const result = await this.pool.query(
      `SELECT id, workspace_id, display_name, transport, endpoint,
                 config, status, last_health_check_at, created_at, updated_at
       FROM mcp_connections
       WHERE id = $1`,
      [id]
    );
    if (result.rows.length === 0) return null;
    return toCamel(result.rows[0]);
  }

  async update(id: string, input: UpdateMCPConnectionInput): Promise<MCPConnection | null> {
    const sets: string[] = [];
    const values: unknown[] = [];
    let i = 1;

    if (input.display_name !== undefined) {
      sets.push(`display_name = $${i++}`); values.push(input.display_name);
    }
    if (input.endpoint !== undefined) {
      sets.push(`endpoint = $${i++}`); values.push(input.endpoint);
    }
    if (input.config !== undefined) {
      sets.push(`config = $${i++}`); values.push(JSON.stringify(input.config));
    }
    if (input.status !== undefined) {
      sets.push(`status = $${i++}`); values.push(input.status);
    }

    if (sets.length === 0) return this.getById(id);

    sets.push(`updated_at = NOW()`);
    values.push(id);

    const result = await this.pool.query(
      `UPDATE mcp_connections
       SET ${sets.join(', ')}
       WHERE id = $${i}
       RETURNING id, workspace_id, display_name, transport, endpoint,
                 config, status, last_health_check_at, created_at, updated_at`,
      values
    );
    if (result.rows.length === 0) return null;
    return toCamel(result.rows[0]);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.pool.query(
      `DELETE FROM mcp_connections WHERE id = $1`,
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  }
}

export class IncidentRepository {
  constructor(private readonly pool: Pool) {}

  async create(input: CreateIncidentInput): Promise<Incident> {
    const result = await this.pool.query(
      `INSERT INTO incidents
         (workspace_id, title, description, severity, target_connector, status)
       VALUES ($1, $2, $3, $4, $5, 'open')
       RETURNING id, workspace_id, title, description, severity,
                 target_connector, status, created_at, updated_at`,
      [
        input.workspace_id,
        input.title,
        input.description,
        input.severity ?? 'medium',
        input.target_connector ?? null,
      ]
    );
    return toCamel(result.rows[0]);
  }

  async listByWorkspace(
    workspaceId: string,
    page = 1,
    limit = 20
  ): Promise<PaginatedResult<Incident>> {
    const offset = (page - 1) * limit;
    const dataResult = await this.pool.query(
      `SELECT id, workspace_id, title, description, severity,
                 target_connector, status, created_at, updated_at
       FROM incidents
       WHERE workspace_id = $1
       ORDER BY created_at DESC
       LIMIT $2 OFFSET $3`,
      [workspaceId, limit, offset]
    );
    const countResult = await this.pool.query(
      `SELECT COUNT(*) FROM incidents WHERE workspace_id = $1`,
      [workspaceId]
    );
    const total = parseInt(countResult.rows[0].count, 10);
    return {
      data: dataResult.rows.map(toCamel),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getById(id: string): Promise<Incident | null> {
    const result = await this.pool.query(
      `SELECT id, workspace_id, title, description, severity,
                 target_connector, status, created_at, updated_at
       FROM incidents
       WHERE id = $1`,
      [id]
    );
    if (result.rows.length === 0) return null;
    return toCamel(result.rows[0]);
  }

  async updateStatus(id: string, status: string): Promise<Incident | null> {
    const result = await this.pool.query(
      `UPDATE incidents
       SET status = $2, updated_at = NOW()
       WHERE id = $1
       RETURNING id, workspace_id, title, description, severity,
                 target_connector, status, created_at, updated_at`,
      [id, status]
    );
    if (result.rows.length === 0) return null;
    return toCamel(result.rows[0]);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.pool.query(
      `DELETE FROM incidents WHERE id = $1`,
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  }
}
