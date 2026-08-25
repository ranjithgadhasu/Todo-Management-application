import TodoItem from './TodoItem.jsx'
import EmptyState from './EmptyState.jsx'

export default function TodoList({ todos, busyId, busyType, onToggle, onEdit, onDelete, onResetFilters }) {
  if (todos.length === 0) {
    return <EmptyState onReset={onResetFilters} />
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          busy={busyId === todo.id ? busyType : null}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
