import express from 'express';
import cors from 'cors';
import { Pool } from 'pg';

const app = express();
const port = parseInt(process.env.PORT || '3000', 10);

const corsOrigin = process.env.UI_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin: corsOrigin }));
app.use(express.json());

// PostgreSQL connection pool. DATABASE_URL is required; fail fast if missing.
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is required');
}
const pool = new Pool({ connectionString: databaseUrl });

// Liveness — process is up, no dependency checks.
app.get('/health/live', (_req, res) => {
  res.json({ status: 'ok', service: 'hyperion-api' });
});

// Readiness — verifies PostgreSQL connectivity with SELECT 1.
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

app.listen(port, '0.0.0.0', () => {
  // eslint-disable-next-line no-console
  console.log(`hyperion-api listening on :${port}`);
});
