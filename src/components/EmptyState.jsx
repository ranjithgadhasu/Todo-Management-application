export default function EmptyState({ title = 'No todos yet', message, onReset }) {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="text-4xl" aria-hidden="true">🗒️</div>
      <h3 className="mt-3 text-base font-semibold text-slate-700">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">
        {message ?? 'Add a new task above, or clear your filters to see everything.'}
      </p>
      {onReset && (
        <button
          onClick={onReset}
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          Reset filters
        </button>
      )}
    </div>
  )
}
