import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, ApiError } from '../api';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

type Severity = 'low' | 'medium' | 'high' | 'critical';

export default function IncidentCreate() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    severity: 'medium' as Severity,
    target_connector: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const body: Record<string, unknown> = {
        title: form.title,
        description: form.description,
        severity: form.severity,
      };
      if (form.target_connector.trim()) {
        body.target_connector = form.target_connector.trim();
      }

      const created = await api.post<{ id: string }>('/api/v1/incidents', body);
      setSuccess(`Incident created (${(created as { id?: string }).id ?? 'unknown'})`);
      setTimeout(() => navigate('/incidents'), 1500);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.error?.message ?? 'Failed to create incident');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={() => {}} />;

  return (
    <div className="max-w-2xl">
      {success ? (
        <div className="rounded-lg border border-green-200 bg-green-50 p-6">
          <h2 className="text-lg font-semibold text-green-800">{success}</h2>
          <p className="mt-2 text-sm text-green-700">
            Redirecting to incidents list…
          </p>
        </div>
      ) : (
        <>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Create Incident</h1>
            <p className="text-slate-600">
              Report an IT operations incident. Investigation is read-only in MVP — no
              remediation actions are available.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Title *</label>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                placeholder="e.g. API returning HTTP 502"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Description *</label>
              <textarea
                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                rows={4}
                placeholder="Describe what you are observing…"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Severity</label>
              <select
                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
                value={form.severity}
                onChange={(e) =>
                  setForm({ ...form, severity: e.target.value as Severity })
                }
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Target Connector (optional)</label>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
                value={form.target_connector}
                onChange={(e) => setForm({ ...form, target_connector: e.target.value })}
                placeholder="e.g. sim-api-01"
              />
              <p className="mt-1 text-xs text-slate-500">
                Connector must be configured in MCP Connections (Stage 06+). Leave blank if
                not yet connected.
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center rounded-md border border-slate-900 bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm disabled:opacity-50 disabled:pointer-events-none hover:bg-slate-800"
              >
                Create Incident
              </button>
            </div>
          </form>

          <p className="mt-6 text-sm text-slate-500">
            <Link to="/incidents" className="text-slate-600 hover:underline">
              ← Back to incidents
            </Link>
          </p>
        </>
      )}
    </div>
  );
}
