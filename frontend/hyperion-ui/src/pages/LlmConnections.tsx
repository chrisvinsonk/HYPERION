import { useEffect, useState } from 'react';
import { api, LLMConnection, ApiError } from '../api';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function LlmConnections() {
  const [connections, setConnections] = useState<LLMConnection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await api.get<LLMConnection[]>('/api/v1/llm-connections');
        if (!cancelled) {
          setConnections(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          const apiErr = err as ApiError;
          setError(apiErr.error?.message ?? 'Failed to load LLM connections');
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
        <h1 className="text-2xl font-bold text-slate-900">LLM Connections</h1>
        <p className="text-slate-600">
          Configure and test OpenAI-compatible LLM endpoints. API keys are encrypted at rest
          and never returned by the API (encryption implemented in Stage 05).
        </p>
      </div>

      {connections.length === 0 ? (
        <EmptyState
          title="No LLM connections yet"
          description="Add an LLM connection to configure your AI provider endpoint."
        />
      ) : (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Name</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Model</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Base URL</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Default</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Enabled</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Last Test</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {connections.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="py-4 text-sm text-slate-900">{c.display_name}</td>
                  <td className="py-4 text-sm text-slate-900">{c.model_id}</td>
                  <td className="py-4 text-sm text-slate-500 truncate max-w-xs">{c.base_url}</td>
                  <td className="py-4 text-sm">{c.is_default ? 'Yes' : 'No'}</td>
                  <td className="py-4 text-sm">{c.is_enabled ? 'Yes' : 'No'}</td>
                  <td className="py-4 text-sm text-slate-500">{c.last_test_status ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500 mb-4">
          <strong>Placeholder:</strong> Create/Edit/Delete forms for LLM connections are
          scaffolding targets. Backend CRUD endpoints exist at `/api/v1/llm-connections`.
          Frontend create form will be wired in a follow-up task.
        </p>
      </div>
    </div>
  );
}
