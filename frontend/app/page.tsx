'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGuestAuth } from '@/components/GuestAuthProvider';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function HomePage() {
  const { guest, loading, loginAsGuest } = useGuestAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!loading && guest) {
    router.replace('/tasks');
    return null;
  }

  // Matches the Figma "Continue as Guest" flow: no name field on this
  // screen — a friendly default guest name is used, and can be changed
  // later from the task board if needed.
  const handleGuestContinue = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await loginAsGuest('Guest');
      router.push('/tasks');
    } catch {
      setError('Could not start a guest session. Is the backend running?');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-8 bg-slate-50 px-4 dark:bg-slate-950">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <div className="flex flex-col items-center gap-8">
        {/* Brand lockup */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 dark:bg-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L22 20H2L12 2Z" className="fill-white dark:fill-slate-900" />
            </svg>
          </div>
          <span className="text-lg font-semibold text-slate-900 dark:text-slate-50">AbleSpace</span>
        </div>

        {/* Card */}
        <div className="w-[340px] rounded-2xl border-t border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col items-center gap-1 text-center">
            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Let&apos;s get back on track</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Continue below to get to your tasks.
            </p>
          </div>

          <form onSubmit={handleGuestContinue} className="mt-6 flex flex-col gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-slate-900 py-3 text-sm font-medium text-white transition-colors
                hover:bg-slate-800 disabled:opacity-60 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              {submitting ? 'Starting…' : 'Continue as Guest'}
            </button>

            {/* Visual only — no OAuth wired up for this assessment; see README
               "Documented deviations" for why. */}
            <button
              type="button"
              disabled
              title="Google login is not wired up for this assessment build"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-200
                py-3 text-sm font-medium text-slate-700 opacity-60 dark:border-slate-700 dark:text-slate-200"
            >
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.26 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.85A11 11 0 0 0 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.34-2.09V7.06H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.85z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1a11 11 0 0 0-9.82 6.06l3.66 2.85C6.71 7.31 9.14 5.38 12 5.38z" />
              </svg>
              Login with Google
            </button>
          </form>

          {error && <p className="mt-3 text-center text-xs text-red-500">{error}</p>}
        </div>

        <p className="max-w-[280px] text-center text-xs text-slate-400 dark:text-slate-500">
          By clicking continue, you agree to our{' '}
          <a href="#" className="underline hover:text-slate-600 dark:hover:text-slate-300">Terms of Service</a> and{' '}
          <a href="#" className="underline hover:text-slate-600 dark:hover:text-slate-300">Privacy Policy</a>
        </p>
      </div>
    </main>
  );
}
