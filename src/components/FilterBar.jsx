const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
]

export default function FilterBar({ value, onChange, counts }) {
  return (
    <div className="inline-flex rounded-lg bg-white p-1 shadow-sm ring-1 ring-slate-200">
      {FILTERS.map((f) => {
        const active = value === f.value
        const count = counts?.[f.value] ?? 0
        return (
          <button
            key={f.value}
            onClick={() => onChange(f.value)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              active
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {f.label}
            <span
              className={`ml-1.5 rounded-full px-1.5 text-xs ${
                active ? 'bg-white/25' : 'bg-slate-200'
              }`}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
