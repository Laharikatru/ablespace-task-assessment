'use client';

import { FormEvent, useState } from 'react';
import type { CreateTaskInput, TaskPriority } from '@/lib/types';
import { Button } from './Button';

type NewTaskInput = Omit<CreateTaskInput, 'ownerId'>;

interface TaskFormProps {
  onSubmit: (input: NewTaskInput) => Promise<void>;
}

export function TaskForm({ onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Give the task a title before adding it.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({ title: title.trim(), description: description.trim() || undefined, priority });
      setTitle('');
      setDescription('');
      setPriority('medium');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add the task. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
      <div className="flex flex-col gap-1">
        <label htmlFor="task-title" className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Task title
        </label>
        <input
          id="task-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Review pull request"
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900
            placeholder:text-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-700
            dark:bg-slate-900 dark:text-slate-50"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="task-description" className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Description (optional)
        </label>
        <textarea
          id="task-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          placeholder="Add any useful detail"
          className="resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900
            placeholder:text-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-700
            dark:bg-slate-900 dark:text-slate-50"
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="task-priority" className="text-xs font-medium text-slate-600 dark:text-slate-300">
            Priority
          </label>
          <select
            id="task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900
              focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <Button type="submit" disabled={submitting}>
          {submitting ? 'Adding…' : 'Add task'}
        </Button>
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}
    </form>
  );
}
