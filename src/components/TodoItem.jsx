import { useEffect, useRef, useState } from 'react'

export default function TodoItem({ todo, onToggle, onEdit, onDelete, busy }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)
  const [editError, setEditError] = useState('')
  const inputRef = useRef(null)

  // Reset the draft whenever we start editing or the todo changes.
  useEffect(() => {
    setDraft(todo.title)
  }, [todo.title, editing])

  // Focus the input as soon as editing starts.
  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const isBusy = busy === 'toggle' || busy === 'delete' || busy === 'edit'

  function startEdit() {
    setDraft(todo.title)
    setEditError('')
    setEditing(true)
  }

  function cancelEdit() {
    setEditing(false)
    setEditError('')
  }

  function submitEdit(e) {
    e.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed) {
      setEditError('Title cannot be empty.')
      return
    }
    if (trimmed === todo.title) {
      setEditing(false) // nothing changed, just close
      return
    }
    onEdit(todo, trimmed, () => {
      setEditing(false) // only close after the API call succeeds
    })
  }

  return (
    <li
      className={`group flex items-start gap-3 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200 transition ${
        todo.completed && !editing ? 'opacity-80' : ''
      }`}
    >
      {/* Toggle complete */}
      <button
        onClick={() => onToggle(todo)}
        disabled={busy === 'toggle' || editing}
        title={todo.completed ? 'Mark as pending' : 'Mark as completed'}
        aria-label="Toggle complete"
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition disabled:opacity-50 ${
          todo.completed
            ? 'border-green-500 bg-green-500 text-white'
            : 'border-slate-300 bg-white text-transparent hover:border-indigo-500'
        }`}
      >
        <svg
          className="h-3 w-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="3"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </button>

      {/* Content */}
      <div className="min-w-0 flex-1">
        {editing ? (
          <form onSubmit={submitEdit} className="space-y-2">
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value)
                if (editError) setEditError('')
              }}
              className="w-full rounded-lg border border-indigo-400 px-3 py-1.5 text-sm outline-none transition focus:ring-2 focus:ring-indigo-200"
            />
            {editError && (
              <p className="text-xs font-medium text-red-600">{editError}</p>
            )}
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={busy === 'edit'}
                className="rounded-md bg-indigo-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
              >
                {busy === 'edit' ? 'Saving…' : 'Save'}
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                disabled={busy === 'edit'}
                className="rounded-md px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-60"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <p
              className={`text-sm break-words ${
                todo.completed ? 'text-slate-400 line-through' : 'text-slate-800'
              }`}
            >
              {todo.title}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>#{todo.id}</span>
              <span
                className={`rounded-full px-2 py-0.5 font-medium ${
                  todo.completed
                    ? 'bg-green-100 text-green-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {todo.completed ? 'Completed' : 'Pending'}
              </span>
              <span>User #{todo.userId}</span>
            </div>
          </>
        )}
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-0.5">
        {!editing && (
          <button
            onClick={startEdit}
            disabled={isBusy}
            title="Edit title"
            aria-label="Edit todo"
            className="rounded-md p-1.5 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-50"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.86 3.14a2.12 2.12 0 013.44 0 2.12 2.12 0 010 3.44L8 19l-4 1 1-4L16.86 3.14z"
              />
            </svg>
          </button>
        )}

        <button
          onClick={() => onDelete(todo)}
          disabled={busy === 'delete' || editing}
          title="Delete todo"
          aria-label="Delete todo"
          className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
        >
          {busy === 'delete' ? (
            <svg
              className="h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z" />
            </svg>
          ) : (
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m1 0v11a2 2 0 01-2 2H9a2 2 0 01-2-2V7m3 4v6m4-6v6"
              />
            </svg>
          )}
        </button>
      </div>
    </li>
  )
}
