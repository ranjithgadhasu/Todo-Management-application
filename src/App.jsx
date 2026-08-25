import { useEffect, useMemo, useState } from 'react'
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from './services/api.js'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'
import SearchBar from './components/SearchBar.jsx'
import FilterBar from './components/FilterBar.jsx'
import LoadingSpinner from './components/LoadingSpinner.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'

export default function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true) // initial fetch
  const [refreshing, setRefreshing] = useState(false) // refresh button
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(null) // { id, type } for the row doing an async op
  const [adding, setAdding] = useState(false)

  // local UI state (filters / search are client-side, no API calls)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  // ----- Initial load + refresh ----------------------------------
  const loadTodos = async (isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true)
    setError('')
    try {
      const data = await getTodos()
      setTodos(data)
    } catch (err) {
      setError(err?.message || 'Failed to load todos. Please try again.')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    loadTodos()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ----- CREATE ---------------------------------------------------
  async function handleAdd(payload) {
    setAdding(true)
    setError('')
    try {
      const created = await createTodo(payload)
      // JSONPlaceholder won't persist, so prepend to keep it visible.
      setTodos((prev) => [created, ...prev])
    } catch (err) {
      setError('Could not add the todo. ' + (err?.message || 'Please try again.'))
    } finally {
      setAdding(false)
    }
  }

  // ----- UPDATE (toggle completed) --------------------------------
  async function handleToggle(todo) {
    setBusy({ id: todo.id, type: 'toggle' })
    setError('')
    // optimistic toggle for instant feedback
    const prev = todos
    setTodos((prevTodos) =>
      prevTodos.map((t) => (t.id === todo.id ? { ...t, completed: !t.completed } : t))
    )
    try {
      await updateTodo(todo.id, { completed: !todo.completed })
    } catch (err) {
      setTodos(prev) // revert on failure
      setError('Could not update the todo. ' + (err?.message || 'Please try again.'))
    } finally {
      setBusy(null)
    }
  }

  // ----- UPDATE (edit title) --------------------------------------
  async function handleEdit(todo, newTitle, onSuccess) {
    setBusy({ id: todo.id, type: 'edit' })
    setError('')
    try {
      await updateTodo(todo.id, { title: newTitle })
      setTodos((prevTodos) =>
        prevTodos.map((t) => (t.id === todo.id ? { ...t, title: newTitle } : t))
      )
      onSuccess() // tells the row to close the edit box
    } catch (err) {
      setError('Could not save the edit. ' + (err?.message || 'Please try again.'))
    } finally {
      setBusy(null)
    }
  }

  // ----- DELETE ---------------------------------------------------
  async function handleDelete(todo) {
    setBusy({ id: todo.id, type: 'delete' })
    setError('')
    try {
      await deleteTodo(todo.id)
      setTodos((prevTodos) => prevTodos.filter((t) => t.id !== todo.id))
    } catch (err) {
      setError('Could not delete the todo. ' + (err?.message || 'Please try again.'))
    } finally {
      setBusy(null)
    }
  }

  // ----- Derived / filtered data ---------------------------------
  const filtered = useMemo(() => {
    let list = todos
    if (filter === 'pending') list = list.filter((t) => !t.completed)
    if (filter === 'completed') list = list.filter((t) => t.completed)
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter((t) => t.title.toLowerCase().includes(q))
    }
    return list
  }, [todos, filter, query])

  const counts = useMemo(() => {
    const completed = todos.filter((t) => t.completed).length
    return {
      all: todos.length,
      pending: todos.length - completed,
      completed,
    }
  }, [todos])

  function resetFilters() {
    setQuery('')
    setFilter('all')
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        {/* Header */}
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-slate-800"> Todo Management application</h1>
       <p className="mt-1 text-sm text-slate-500">
  CRUD demo using the JSONPlaceholder API
</p>
        </header>

        {/* Create form */}
        <div className="mb-5">
          <TodoForm onAdd={handleAdd} submitting={adding} />
        </div>

        {/* Toolbar: search + filter + refresh */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="sm:w-64">
            <SearchBar value={query} onChange={setQuery} />
          </div>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <FilterBar value={filter} onChange={setFilter} counts={counts} />
            <button
              onClick={() => loadTodos(true)}
              disabled={loading || refreshing}
              title="Refresh"
              aria-label="Refresh todos"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-600 shadow-sm ring-1 ring-slate-200 transition hover:text-indigo-600 disabled:opacity-50"
            >
              <svg
                className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h5M20 20v-5h-5M4.93 15a8 8 0 0013.7 3M19.07 9a8 8 0 00-13.7-3"
                />
              </svg>
              Refresh
            </button>
          </div>
        </div>

        {/* Error banner */}
        {error && (
          <div className="mb-4">
            <ErrorMessage message={error} onRetry={() => loadTodos()} />
          </div>
        )}

        {/* Content area */}
        {loading ? (
          <LoadingSpinner label="Fetching todos…" />
        ) : (
          <>
            <p className="mb-2 text-xs font-medium text-slate-400">
              {query || filter !== 'all'
                ? `Showing ${filtered.length} of ${todos.length} todos`
                : `${todos.length} todos`}
            </p>
            <TodoList
              todos={filtered}
              busyId={busy ? busy.id : null}
              busyType={busy ? busy.type : null}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onResetFilters={resetFilters}
            />
          </>
        )}
      </div>
    </div>
  )
}
