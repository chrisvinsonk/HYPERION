export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] text-slate-500">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mb-4"></div>
      <p className="text-sm">Loading…</p>
    </div>
  );
}
