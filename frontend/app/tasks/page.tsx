'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useGuestAuth } from '@/components/GuestAuthProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import { TaskColumn } from '@/components/TaskColumn';
import { TaskForm } from '@/components/TaskForm';
import { Button } from '@/components/Button';
import { api } from '@/lib/api';
import type { CreateTaskInput, Task, TaskStatus } from '@/lib/types';

const columns: { status: TaskStatus; title: string }[] = [
  { status: 'todo', title: 'To do' },
  { status: 'in_progress', title: 'In progress' },
  { status: 'done', title: 'Done' },
];

export default function TasksPage() {
  const { guest, loading: authLoading, logout } = useGuestAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !guest) router.replace('/');
  }, [authLoading, guest, router]);

  const loadTasks = useCallback(async () => {
    if (!guest) return;
    setLoading(true);
    try {
      const data = await api.listTasks(guest.id);
      setTasks(data);
      setError(null);
    } catch {
      setError('Could not load tasks. Is the backend running on port 3001?');
    } finally {
      setLoading(false);
    }
  }, [guest]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  if (authLoading || !guest) return null;

  const handleCreate = async (input: Omit<CreateTaskInput, 'ownerId'>) => {
    const task = await api.createTask({ ...input, ownerId: guest.id });
    setTasks((prev) => [task, ...prev]);
  };

  const handleMove = async (id: string, status: TaskStatus) => {
    // Optimistic update — the board should feel instant; roll back on failure.
    const prevTasks = tasks;
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    try {
      await api.updateTask(id, guest.id, { status });
    } catch {
      setTasks(prevTasks);
      setError('Could not move that task. Try again.');
    }
  };

  const handleDelete = async (id: string) => {
    const prevTasks = tasks;
    setTasks((prev) => prev.filter((t) => t.id !== id));
    try {
      await api.deleteTask(id, guest.id);
    } catch {
      setTasks(prevTasks);
      setError('Could not delete that task. Try again.');
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-4 py-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50">AbleSpace Tasks</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Signed in as {guest.name} (guest)</p>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="ghost" onClick={logout}>
            Sign out
          </Button>
        </div>
      </header>

      <TaskForm onSubmit={handleCreate} />

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">Loading tasks…</p>
      ) : (
        <div className="flex flex-col gap-4 md:flex-row">
          {columns.map((col) => (
            <TaskColumn
              key={col.status}
              title={col.title}
              status={col.status}
              tasks={tasks.filter((t) => t.status === col.status)}
              onMove={handleMove}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </main>
  );
}
