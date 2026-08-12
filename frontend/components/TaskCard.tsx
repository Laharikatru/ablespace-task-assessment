'use client';

import type { Task, TaskStatus } from '@/lib/types';

const priorityStyles: Record<Task['priority'], string> = {
  low: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  medium: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
  high: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400',
};

const statusOrder: TaskStatus[] = ['todo', 'in_progress', 'done'];
const statusLabels: Record<TaskStatus, string> = {
  todo: 'To do',
  in_progress: 'In progress',
  done: 'Done',
};

interface TaskCardProps {
  task: Task;
  onMove: (status: TaskStatus) => void;
  onDelete: () => void;
}

export function TaskCard({ task, onMove, onDelete }: TaskCardProps) {
  const nextStatus = statusOrder[(statusOrder.indexOf(task.status) + 1) % statusOrder.length];

  return (
    <div
      className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow
        hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-medium leading-snug text-slate-900 dark:text-slate-50">{task.title}</h3>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium capitalize ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{task.description}</p>
      )}

      {task.dueDate && (
        <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
          Due {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
        <button
          onClick={() => onMove(nextStatus)}
          className="text-xs font-medium text-brand-500 hover:text-brand-600"
        >
          Move to {statusLabels[nextStatus]} →
        </button>
        <button
          onClick={onDelete}
          aria-label={`Delete "${task.title}"`}
          className="text-xs font-medium text-red-500 hover:text-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
