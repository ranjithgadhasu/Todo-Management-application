# ✅ Todo App — CRUD API Integration

A todo management app built with **React + Vite + Tailwind CSS** and connected to the
[JSONPlaceholder](https://jsonplaceholder.typicode.com) public REST API.

**Plain JavaScript only** — no TypeScript, no Next.js.

## ✨ Features

- **Fetch & display** todos from `GET /todos` (title, status, id, user id)
- **Create** a todo — `POST /todos`
- **Update** (toggle completed) — `PATCH /todos/:id`
- **Delete** a todo — `DELETE /todos/:id`
- **Search** tasks by title
- **Filter** by All / Pending / Completed (with live counts)
- **Loading indicators** for initial fetch, refresh, add, and row actions
- **Error handling** with clear messages + retry
- **Empty state** when no todos match
- **Refresh** button to re-fetch from the API
- Fully **responsive** UI

## 🚀 Getting Started

```bash
cd todo-app
npm install
npm run dev
```

Open `http://localhost:5173` (or the preview URL shown in the terminal).

Production build:

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
todo-app/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                 # React entry
    ├── index.css                # Tailwind styles
    ├── App.jsx                  # State + CRUD logic + layout
    ├── services/
    │   └── api.js               # All API calls live here (axios)
    └── components/
        ├── TodoForm.jsx         # Create form + validation
        ├── TodoList.jsx         # Renders the list / empty state
        ├── TodoItem.jsx         # Single row (toggle + delete)
        ├── SearchBar.jsx        # Search input
        ├── FilterBar.jsx        # All / Pending / Completed
        ├── LoadingSpinner.jsx   # Loading indicator
        ├── ErrorMessage.jsx     # Error + retry
        └── EmptyState.jsx       # No todos message
```

## 🧠 Concepts Covered

- CRUD API integration (GET, POST, PATCH, DELETE)
- Axios for HTTP requests, centralized in one service file
- `async` / `await`
- React state management (`useState`, `useEffect`, `useMemo`)
- Form handling + validation
- Loading, error, and empty states
- Optimistic UI update for toggling
- Reusable, single-responsibility components

## ⚠️ Note

JSONPlaceholder simulates a real backend but does **not persist** changes. New todos are
kept locally in state for the current session, and the refresh button restores the
original data from the API.
