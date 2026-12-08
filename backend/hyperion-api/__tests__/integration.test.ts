import { Pool } from 'pg';
import { runMigrations, pool, closePool } from '../src/db';
import { app } from '../src/index';

// We import the app and start it on a test port for integration testing.
// The DATABASE_URL must point to a test PostgreSQL instance.

const TEST_PORT = 31999;

async function main() {
  // Run migrations against the test database.
  await runMigrations();

  const server = app.listen(TEST_PORT, '0.0.0.0');
  const base = `http://localhost:${TEST_PORT}`;

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, message: string) {
    if (condition) {
      passed++;
      // eslint-disable-next-line no-console
      console.log(`PASS: ${message}`);
    } else {
      failed++;
      // eslint-disable-next-line no-console
      console.error(`FAIL: ${message}`);
    }
  }

  async function json(path: string, init?: RequestInit) {
    const res = await fetch(`${base}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
      ...init,
    });
    const body = res.headers.get('content-type')?.includes('application/json')
      ? await res.json()
      : await res.text();
    return { status: res.status, body, headers: res.headers };
  }

  // ── Health checks ──
  {
    const { status, body } = await json('/health/live');
    assert(status === 200 && body.status === 'ok', 'GET /health/live returns ok');
  }

  {
    const { status, body } = await json('/health/ready');
    assert(status === 200 && body.status === 'ok' && body.database.ok === 1, 'GET /health/ready returns ok with DB SELECT 1');
  }

  // ── Swagger docs ──
  {
    const res = await fetch(`${base}/api-docs`);
    assert(res.status === 200, 'GET /api-docs returns 200 (Swagger UI)');
  }

  {
    const res = await fetch(`${base}/api-docs/swagger.json`);
    assert(res.status === 200, 'GET /api-docs/swagger.json returns 200 (OpenAPI spec)');
    const spec = await res.json();
    assert(spec.openapi === '3.0.0', 'Swagger spec is OpenAPI 3.0');
  }

  // ── Workspace CRUD ──
  let workspaceId = '';
  {
    const { status, body } = await json('/api/v1/workspaces', {
      method: 'POST',
      body: JSON.stringify({ name: 'Test Workspace', slug: 'test-workspace' }),
    });
    assert(status === 201, 'POST /api/v1/workspaces returns 201');
    workspaceId = (body as { id?: string }).id ?? '';
    assert(typeof workspaceId === 'string' && workspaceId.length > 0, 'Workspace has an ID');
    assert((body as { name?: string }).name === 'Test Workspace', 'Workspace name matches');
    assert((body as { slug?: string }).slug === 'test-workspace', 'Workspace slug matches');
    assert((body as { api_key?: unknown }).api_key === undefined, 'No api_key field returned');
  }

  {
    const { status, body } = await json('/api/v1/workspaces');
    assert(status === 200, 'GET /api/v1/workspaces returns 200');
    assert(Array.isArray(body), 'Workspaces response is an array');
    assert((body as unknown[]).length >= 1, 'At least one workspace exists');
  }

  {
    const { status, body } = await json(`/api/v1/workspaces/${workspaceId}`);
    assert(status === 200, 'GET /api/v1/workspaces/:id returns 200');
    assert((body as { id?: string }).id === workspaceId, 'Returned workspace matches requested ID');
  }

  // ── Duplicate slug → 409 ──
  {
    const { status } = await json('/api/v1/workspaces', {
      method: 'POST',
      body: JSON.stringify({ name: 'Dup', slug: 'test-workspace' }),
    });
    assert(status === 409, 'Duplicate workspace slug returns 409');
  }

  // ── Invalid slug → 400 ──
  {
    const { status } = await json('/api/v1/workspaces', {
      method: 'POST',
      body: JSON.stringify({ name: 'Bad', slug: 'BAD SLUG!' }),
    });
    assert(status === 400, 'Invalid workspace slug returns 400');
  }

  // ── LLM Connection CRUD ──
  let llmConnectionId = '';
  {
    const { status, body } = await json(
      `/api/v1/workspaces/${workspaceId}/llm-connections`,
      {
        method: 'POST',
        body: JSON.stringify({
          workspace_id: workspaceId,
          display_name: 'Primary LLM',
          base_url: 'https://api.example.com/v1',
          model_id: 'gpt-4',
          request_timeout_ms: 30000,
          is_default: true,
          is_enabled: true,
        }),
      }
    );
    assert(status === 201, 'POST llm-connections returns 201');
    llmConnectionId = (body as { id?: string }).id ?? '';
    assert(typeof llmConnectionId === 'string' && llmConnectionId.length > 0, 'LLM connection has an ID');
    assert((body as { api_key?: unknown }).api_key === undefined, 'No api_key stored/returned (encryption deferred to Stage 05)');
    assert((body as { customHeaders?: unknown }).customHeaders !== undefined, 'customHeaders present');
  }

  {
    const { status, body } = await json(
      `/api/v1/workspaces/${workspaceId}/llm-connections`
    );
    assert(status === 200, 'GET llm-connections returns 200');
    assert(Array.isArray(body), 'LLM connections response is an array');
    assert((body as unknown[]).length >= 1, 'At least one LLM connection exists');
  }

  {
    const { status, body } = await json(`/api/v1/llm-connections/${llmConnectionId}`);
    assert(status === 200, 'GET /api/v1/llm-connections/:id returns 200');
    assert((body as { id?: string }).id === llmConnectionId, 'Returned LLM connection matches');
  }

  {
    const { status, body } = await json(`/api/v1/llm-connections/${llmConnectionId}`, {
      method: 'PUT',
      body: JSON.stringify({ display_name: 'Updated LLM' }),
    });
    assert(status === 200, 'PUT /api/v1/llm-connections/:id returns 200');
    assert((body as { displayName?: string }).displayName === 'Updated LLM', 'LLM connection updated');
  }

  // ── MCP Connection CRUD ──
  let mcpConnectionId = '';
  {
    const { status, body } = await json(
      `/api/v1/workspaces/${workspaceId}/mcp-connections`,
      {
        method: 'POST',
        body: JSON.stringify({
          workspace_id: workspaceId,
          display_name: 'Linux Simulator',
          transport: 'streamable_http',
          endpoint: 'http://hyperion-engine:81000/mcp',
          config: { target: 'sim-api-01' },
        }),
      }
    );
    assert(status === 201, 'POST mcp-connections returns 201');
    mcpConnectionId = (body as { id?: string }).id ?? '';
    assert(typeof mcpConnectionId === 'string' && mcpConnectionId.length > 0, 'MCP connection has an ID');
  }

  {
    const { status, body } = await json(
      `/api/v1/workspaces/${workspaceId}/mcp-connections`
    );
    assert(status === 200, 'GET mcp-connections returns 200');
    assert(Array.isArray(body), 'MCP connections response is an array');
  }

  // ── Incident CRUD ──
  let incidentId = '';
  {
    const { status, body } = await json(
      `/api/v1/workspaces/${workspaceId}/incidents`,
      {
        method: 'POST',
        body: JSON.stringify({
          workspace_id: workspaceId,
          title: 'API returning HTTP 502',
          description: 'Backend service is returning 502 Bad Gateway',
          severity: 'high',
          target_connector: 'sim-api-01',
        }),
      }
    );
    assert(status === 201, 'POST /api/v1/workspaces/:id/incidents returns 201');
    incidentId = (body as { id?: string }).id ?? '';
    assert(typeof incidentId === 'string' && incidentId.length > 0, 'Incident has an ID');
    assert((body as { status?: string }).status === 'open', 'Incident default status is open');
  }

  {
    const { status, body } = await json(
      `/api/v1/workspaces/${workspaceId}/incidents?page=1&limit=10`
    );
    assert(status === 200, 'GET incidents with pagination returns 200');
    assert(body.data !== undefined, 'Paginated response has data');
    assert(body.total !== undefined, 'Paginated response has total');
    assert(body.page === 1, 'Paginated response has page');
    assert(body.totalPages !== undefined, 'Paginated response has totalPages');
  }

  {
    const { status, body } = await json(`/api/v1/incidents/${incidentId}`);
    assert(status === 200, 'GET /api/v1/incidents/:id returns 200');
    assert((body as { id?: string }).id === incidentId, 'Returned incident matches');
  }

  {
    const { status, body } = await json(`/api/v1/incidents/${incidentId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status: 'investigating' }),
    });
    assert(status === 200, 'PUT /api/v1/incidents/:id/status returns 200');
    assert((body as { status?: string }).status === 'investigating', 'Incident status updated');
  }

  // ── Unknown ID → 404 ──
  {
    const { status } = await json('/api/v1/incidents/00000000-0000-0000-0000-000000000000');
    assert(status === 404, 'Unknown incident ID returns 404');
  }

  // ── Express → Python internal call ──
  {
    const { status, body } = await json('/api/v1/internal/health');
    assert(status === 200, 'GET /api/v1/internal/health returns 200');
    assert(body.status === 'ok', 'Internal health returns ok status');
    assert(body.engine.status === 'ok', 'Engine reports ok status');
    assert(body.engine.service === 'hyperion-engine', 'Engine service name matches');
    console.log('  → Express successfully called Python engine over Docker DNS');
  }

  // ── Cleanup: delete in reverse order ──
  {
    const { status } = await json(`/api/v1/incidents/${incidentId}`, { method: 'DELETE' });
    assert(status === 204, 'DELETE incident returns 204');
  }
  {
    const { status } = await json(`/api/v1/llm-connections/${llmConnectionId}`, {
      method: 'DELETE',
    });
    assert(status === 204, 'DELETE llm-connection returns 204');
  }
  {
    const { status } = await json(`/api/v1/mcp-connections/${mcpConnectionId}`, {
      method: 'DELETE',
    });
    assert(status === 204, 'DELETE mcp-connection returns 204');
  }
  {
    const { status } = await json(`/api/v1/workspaces/${workspaceId}`, {
      method: 'DELETE',
    });
    assert(status === 204, 'DELETE workspace returns 204');
  }

  server.close();
  await closePool();

  // eslint-disable-next-line no-console
  console.log(`\nIntegration tests: ${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Integration test suite failed:', err);
  process.exit(1);
});
