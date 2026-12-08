import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, Incident, ApiError, PaginatedIncidents } from '../api';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function IncidentsList() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await api.get<PaginatedIncidents>(
          `/api/v1/incidents?page=${page}&limit=${limit}`
        );
        if (!cancelled) {
          setIncidents(data.data);
          setTotal(data.total);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          const apiErr = err as ApiError;
          setError(apiErr.error?.message ?? 'Failed to load incidents');
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [page, limit]);

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />;

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Incidents</h1>
          <p className="text-slate-600">
            Create and track IT operations incidents. Investigation engine: Stage 08.
          </p>
        </div>
        <Link to="/incidents/create" className="inline-flex items-center rounded-md border border-slate-900 bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800">
          Create Incident
        </Link>
      </div>

      {incidents.length === 0 ? (
        <EmptyState
          title="No incidents yet"
          description="Create your first incident to begin tracking an issue."
        />
      ) : (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Title</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Severity</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="pb-3 text-xs font-semibold text-slate-500 uppercase">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {incidents.map((incident) => (
                <tr key={incident.id} className="hover:bg-slate-50">
                  <td className="py-4 text-sm text-slate-900">
                    <Link to={`/incidents/${incident.id}`} className="hover:underline">
                      {incident.title}
                    </Link>
                  </td>
                  <td className="py-4 text-sm">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
                        incident.severity === 'critical'
                          ? 'bg-red-50 text-red-700'
                          : incident.severity === 'high'
                          ? 'bg-orange-50 text-orange-700'
                          : incident.severity === 'medium'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-green-50 text-green-700'
                      }`}
                    >
                      {incident.severity}
                    </span>
                  </td>
                  <td className="py-4 text-sm">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
                        incident.status === 'open'
                          ? 'bg-red-50 text-red-700'
                          : incident.status === 'investigating'
                          ? 'bg-amber-50 text-amber-700'
                          : incident.status === 'resolved'
                          ? 'bg-green-50 text-green-700'
                          : 'bg-slate-50 text-slate-700'
                      }`}
                    >
                      {incident.status}
                    </span>
                  </td>
                  <td className="py-4 text-sm text-slate-500">
                    {new Date(incident.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-slate-600">
          <p>Page {page} of {totalPages} ({total} total)</p>
          <div className="flex gap-1">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="rounded-md border border-slate-300 bg-white px-3 py-1 text-sm font-medium disabled:opacity-50 disabled:pointer-events-none hover:bg-slate-50"
            >
              Prev
            </button>
            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="rounded-md border border-slate-300 bg-white px-3 py-1 text-sm font-medium disabled:opacity-50 disabled:pointer-events-none hover:bg-slate-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
