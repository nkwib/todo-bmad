const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || `Request failed: ${res.status}`);
  }

  if (res.status === 204) {
    return null;
  }

  return res.json();
}

export const api = {
  listTodos: () => request('/api/todos'),
  createTodo: (text) => request('/api/todos', { method: 'POST', body: JSON.stringify({ text }) }),
  toggleTodo: (id, completed) =>
    request(`/api/todos/${id}`, { method: 'PATCH', body: JSON.stringify({ completed }) }),
  deleteTodo: (id) => request(`/api/todos/${id}`, { method: 'DELETE' })
};
