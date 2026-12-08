import express from 'express';
import cors from 'cors';
import { pool, runMigrations, closePool } from './db';
import { requestId, errorHandler } from './middleware';
import { createWorkspacesRouter } from './routes/workspaces';
import { createLLMConnectionsRouter } from './routes/llmConnections';
import { createMCPConnectionsRouter } from './routes/mcpConnections';
import { createIncidentsRouter } from './routes/incidents';
import { WorkspaceRepository } from './repositories';
import { LLMConnectionRepository } from './repositories';
import { MCPConnectionRepository } from './repositories';
import { IncidentRepository } from './repositories';
import { setupSwagger } from './swagger/swagger';
import { engineHealth } from './internal_client';

export const app = express();

const port = parseInt(process.env.PORT || '31000', 10);
const engineBaseUrl = process.env.ENGINE_BASE_URL || 'http://hyperion-engine:8100';
const internalApiToken = process.env.HYPERION_INTERNAL_API_TOKEN;

// Fail fast if required secrets are absent.
if (!internalApiToken) {
  throw new Error('HYPERION_INTERNAL_API_TOKEN is required');
}

const corsOrigin = process.env.UI_ORIGIN || 'http://localhost:51734';
app.use(cors({ origin: corsOrigin }));
app.use(express.json());
app.use(requestId);

// Swagger API docs
setupSwagger(app);

// Health endpoints
app.get('/health/live', (_req, res) => {
  res.json({ status: 'ok', service: 'hyperion-api' });
});

app.get('/health/ready', async (_req, res) => {
  try {
    const result = await pool.query('SELECT 1 AS ok');
    res.json({
      status: 'ok',
      service: 'hyperion-api',
      database: result.rows[0],
    });
  } catch (err) {
    res.status(503).json({
      status: 'unready',
      service: 'hyperion-api',
      error: err instanceof Error ? err.message : String(err),
    });
  }
});

// API v1 routes
const workspaceRepo = new WorkspaceRepository(pool);
const llmConnectionRepo = new LLMConnectionRepository(pool);
const mcpConnectionRepo = new MCPConnectionRepository(pool);
const incidentRepo = new IncidentRepository(pool);

app.use('/api/v1', createWorkspacesRouter(workspaceRepo));
app.use('/api/v1', createLLMConnectionsRouter(llmConnectionRepo));
app.use('/api/v1', createMCPConnectionsRouter(mcpConnectionRepo));
app.use('/api/v1', createIncidentsRouter(incidentRepo));

// Internal API — proxies to the Python engine over Docker DNS.
app.get('/api/v1/internal/health', async (_req, res) => {
  try {
    const result = await engineHealth();
    res.json({
      status: 'ok',
      service: 'hyperion-api',
      engine: result,
    });
  } catch (err) {
    res.status(503).json({
      status: 'unready',
      service: 'hyperion-api',
      engine: {
        status: 'unreachable',
        error: err instanceof Error ? err.message : String(err),
      },
    });
  }
});

// Error handler (must be last)
app.use(errorHandler);

// Only start the server when run directly, not when imported for testing.
if (require.main === module) {
  runMigrations()
    .then(() => {
      app.listen(port, '0.0.0.0', () => {
        // eslint-disable-next-line no-console
        console.log(`hyperion-api listening on :${port}`);
        // eslint-disable-next-line no-console
        console.log(`Swagger docs available at http://localhost:${port}/api-docs`);
        // eslint-disable-next-line no-console
        console.log(`Engine base URL: ${engineBaseUrl}`);
      });
    })
    .catch((err) => {
      // eslint-disable-next-line no-console
      console.error('Failed to run migrations:', err);
      process.exit(1);
    });
}

process.on('SIGTERM', async () => {
  await pool.end();
  process.exit(0);
});

process.on('SIGINT', async () => {
  await pool.end();
  process.exit(0);
});
