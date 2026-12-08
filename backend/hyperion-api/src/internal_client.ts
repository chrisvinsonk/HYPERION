import { AppError } from './middleware';

const ENGINE_BASE_URL = process.env.ENGINE_BASE_URL || 'http://hyperion-engine:8100';
const INTERNAL_API_TOKEN = process.env.HYPERION_INTERNAL_API_TOKEN;

if (!INTERNAL_API_TOKEN) {
  throw new Error('HYPERION_INTERNAL_API_TOKEN is required');
}

export async function callEngineInternal(
  path: string,
  init?: RequestInit
): Promise<Response> {
  const res = await fetch(`${ENGINE_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${INTERNAL_API_TOKEN}`,
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!res.ok) {
    const err = new Error(`Engine API error ${res.status}`) as Error & {
      status?: number;
      body?: unknown;
    };
    err.status = res.status;
    try {
      err.body = await res.json();
    } catch {
      err.body = await res.text();
    }
    throw err;
  }

  return res;
}

export async function engineHealth(): Promise<{ status: string; service: string }> {
  const res = await callEngineInternal('/internal/v1/health');
  return (await res.json()) as { status: string; service: string };
}
