type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export default function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] text-slate-500">
      <h2 className="text-lg font-medium">{title}</h2>
      <p className="mt-2 text-sm">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-4 inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset hover:bg-slate-50"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
