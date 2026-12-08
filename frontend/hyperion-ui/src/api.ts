/// <reference types="vite/client" />

declare interface ImportMetaEnv {
  VITE_API_BASE_URL?: string;
  [key: string]: string | undefined;
}

declare interface ImportMeta {
  env: ImportMetaEnv;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:31000';

async function request(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!res.ok) {
    const err = new Error(`API error ${res.status}`) as Error & {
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

  const contentType = res.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    return res.json();
  }
  return res.text();
}

export const api = {
  get: <T>(path: string): Promise<T> => request(path) as Promise<T>,
  post: <T>(path: string, body?: unknown): Promise<T> =>
    request(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }) as Promise<T>,
  put: <T>(path: string, body?: unknown): Promise<T> =>
    request(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }) as Promise<T>,
  del: <T>(path: string): Promise<T> => request(path, { method: 'DELETE' }) as Promise<T>,
};

export type Workspace = {
  id: string;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string;
};

export type LLMConnection = {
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
  last_test_at: string | null;
  created_at: string;
  updated_at: string;
};

export type MCPConnection = {
  id: string;
  workspace_id: string;
  display_name: string;
  transport: string;
  endpoint: string;
  config: Record<string, unknown>;
  status: string;
  last_health_check_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Incident = {
  id: string;
  workspace_id: string;
  title: string;
  description: string;
  severity: string;
  target_connector: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

export type PaginatedIncidents = {
  data: Incident[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type ApiError = {
  error: {
    code: string;
    message: string;
    requestId: string | null;
  };
};
