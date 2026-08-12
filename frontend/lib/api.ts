import type { CreateTaskInput, GuestUser, Task, TaskStatus, UpdateTaskInput } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = Array.isArray(body.message) ? body.message.join(', ') : body.message;
    throw new Error(message || `Request failed (${res.status})`);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  guestLogin: (name: string) =>
    request<GuestUser>('/auth/guest', { method: 'POST', body: JSON.stringify({ name }) }),

  listTasks: (ownerId: string, status?: TaskStatus) => {
    const query = status ? `?ownerId=${ownerId}&status=${status}` : `?ownerId=${ownerId}`;
    return request<Task[]>(`/tasks${query}`);
  },

  createTask: (input: CreateTaskInput) =>
    request<Task>('/tasks', { method: 'POST', body: JSON.stringify(input) }),

  updateTask: (id: string, ownerId: string, input: UpdateTaskInput) =>
    request<Task>(`/tasks/${id}?ownerId=${ownerId}`, {
      method: 'PATCH',
      body: JSON.stringify(input),
    }),

  deleteTask: (id: string, ownerId: string) =>
    request<void>(`/tasks/${id}?ownerId=${ownerId}`, { method: 'DELETE' }),
};
