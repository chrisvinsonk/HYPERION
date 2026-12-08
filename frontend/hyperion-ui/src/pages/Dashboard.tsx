import { useEffect, useState } from 'react';
import { api, Workspace, LLMConnection, MCPConnection, Incident, ApiError, PaginatedIncidents } from '../api';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function Dashboard() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [llmConnections, setLlmConnections] = useState<LLMConnection[]>([]);
  const [mcpConnections, setMcpConnections] = useState<MCPConnection[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [w, l, m, i] = await Promise.all([
          api.get<Workspace[]>('/api/v1/workspaces').catch(() => [] as Workspace[]),
          api.get<LLMConnection[]>('/api/v1/llm-connections').catch(() => [] as LLMConnection[]),
          api.get<MCPConnection[]>('/api/v1/mcp-connections').catch(() => [] as MCPConnection[]),
          api.get<PaginatedIncidents>('/api/v1/incidents?page=1&limit=10').catch(() => ({ data: [] as Incident[] })),
        ]);
        if (!cancelled) {
          setWorkspaces(w);
          setLlmConnections(l);
          setMcpConnections(m);
          setIncidents(Array.isArray(i) ? i : i.data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          const apiErr = err as ApiError;
          setError(apiErr.error?.message ?? 'Failed to load dashboard');
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">IT Operations Investigation Platform — real data from API.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Workspaces</p>
          <p className="text-3xl font-semibold text-slate-900">{workspaces.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">LLM Connections</p>
          <p className="text-3xl font-semibold text-slate-900">{llmConnections.length}</p>
          <p className="mt-1 text-xs text-slate-400">API key encryption: Stage 05</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">MCP Connections</p>
          <p className="text-3xl font-semibold text-slate-900">{mcpConnections.length}</p>
          <p className="mt-1 text-xs text-slate-400">MCP discovery: Stage 06</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Incidents</p>
          <p className="text-3xl font-semibold text-slate-900">{incidents.length}</p>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Incidents</h2>
        {incidents.length === 0 ? (
          <EmptyState
            title="No incidents yet"
            description="Create your first incident to begin an investigation."
          />
        ) : (
          <ul className="divide-y divide-slate-100">
            {incidents.slice(0, 5).map((incident) => (
              <li key={incident.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-slate-900">{incident.title}</p>
                  <p className="text-xs text-slate-500 truncate max-w-xs">{incident.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
                      incident.status === 'open'
                        ? 'bg-red-50 text-red-700'
                        : incident.status === 'investigating'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-green-50 text-green-700'
                    }`}
                  >
                    {incident.status}
                  </span>
                  <span className="text-xs text-slate-400">{new Date(incident.created_at).toLocaleDateString()}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">LLM Connections</h3>
          {llmConnections.length === 0 ? (
            <p className="text-xs text-slate-500">No LLM connections configured.</p>
          ) : (
            <ul className="space-y-2">
              {llmConnections.map((c) => (
                <li key={c.id} className="flex items-center justify-between text-sm">
                  <span className="truncate max-w-xs">{c.display_name}</span>
                  <span className="text-xs text-slate-400">{c.model_id}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">MCP Connections</h3>
          {mcpConnections.length === 0 ? (
            <p className="text-xs text-slate-500">No MCP connections configured.</p>
          ) : (
            <ul className="space-y-2">
              {mcpConnections.map((c) => (
                <li key={c.id} className="flex items-center justify-between text-sm">
                  <span className="truncate max-w-xs">{c.display_name}</span>
                  <span className="text-xs text-slate-400">{c.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
