import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { GuestAuthProvider } from '@/components/GuestAuthProvider';

export const metadata: Metadata = {
  title: 'AbleSpace Tasks',
  description: 'Task management assessment build',
};

// Runs before React hydrates, so the correct theme class is on <html>
// from the very first paint — no flash of light theme before switching
// to dark.
const themeInitScript = `
  (function() {
    try {
      var stored = localStorage.getItem('ablespace-theme');
      var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      if (theme === 'dark') document.documentElement.classList.add('dark');
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-50 transition-colors">
        <ThemeProvider>
          <GuestAuthProvider>{children}</GuestAuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
