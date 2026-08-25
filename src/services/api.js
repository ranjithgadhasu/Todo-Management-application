
// API Service
// A single place where every network call lives.
// Components never talk to fetch/axios directly — they call these
// helpers. Swap axios for fetch, or change the base URL, in one spot.

import axios from 'axios'

const API_BASE_URL = 'https://jsonplaceholder.typicode.com'
const LIMIT = 10 // keep the list small and readable

// Reusable axios instance so headers/timeouts stay consistent.
const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// ----- GET all todos (optionally limited) -----
export async function getTodos() {
  const { data } = await client.get('/todos', {
    params: { _limit: LIMIT },
  })
  return data
}

// ----- POST a new todo -----------
export async function createTodo(payload) {
  const { data } = await client.post('/todos', {
    userId: 1,
    title: payload.title,
    completed: payload.completed,
  })
  return data
}

// ----- PATCH an existing todo (partial update) ----
export async function updateTodo(id, updates) {
  const { data } = await client.patch(`/todos/${id}`, updates)
  return data
}

// ----- DELETE a todo --------
export async function deleteTodo(id) {
  const { data } = await client.delete(`/todos/${id}`)
  return data
}
