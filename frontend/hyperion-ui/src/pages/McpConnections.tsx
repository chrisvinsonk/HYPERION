import { useEffect, useState } from 'react';
import { api, MCPConnection, ApiError } from '../api';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function McpConnections() {
  const [connections, setConnections] = useState<MCPConnection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await api.get<MCPConnection[]>('/api/v1/mcp-connections');
        if (!cancelled) {
          setConnections(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          const apiErr = err as ApiError;
          setError(apiErr.error?.message ?? 'Failed to load MCP connections');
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
        <h1 className="text-2xl font-bold text-slate-900">MCP Connections</h1>
        <p className="text-slate-600">
          Register and manage Model Context Protocol (MCP) servers. Real dynamic tool
          discovery is implemented in Stage 06.
        </p>
      </div>

      {connections.length === 0 ? (
        <EmptyState
          title="No MCP connections yet"
          description="Add an MCP connection to register a connector server."
        />
      ) : (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Name</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Transport</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Endpoint</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Last Health Check</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {connections.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="py-4 text-sm text-slate-900">{c.display_name}</td>
                  <td className="py-4 text-sm text-slate-900">{c.transport}</td>
                  <td className="py-4 text-sm text-slate-500 truncate max-w-xs">{c.endpoint}</td>
                  <td className="py-4 text-sm">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
                        c.status === 'connected'
                          ? 'bg-green-50 text-green-700'
                          : c.status === 'disconnected'
                          ? 'bg-slate-50 text-slate-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="py-4 text-sm text-slate-500">{c.last_health_check_at ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500 mb-4">
          <strong>Placeholder:</strong> Create/Edit/Delete forms for MCP connections are
          scaffolding targets. Backend CRUD endpoints exist at `/api/v1/mcp-connections`.
          Frontend create form will be wired in a follow-up task.
        </p>
      </div>
    </div>
  );
}
