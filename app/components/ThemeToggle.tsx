'use client'

import { useContext } from 'react';
import { ThemeContext } from './ThemeProvider';

export function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="fixed right-4 top-4 z-40 inline-flex h-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-4 text-sm font-semibold text-[var(--foreground)] shadow-[0_20px_50px_-20px_rgba(15,23,42,0.45)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-[var(--surface)]"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </button>
  );
}
