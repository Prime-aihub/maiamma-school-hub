'use client'

import { useState } from 'react';

interface AuthFormProps {
  onSubmit: (values: { identifier: string; password: string; remember: boolean }) => void;
  submitLabel: string;
  showRemember?: boolean;
  showForgot?: boolean;
}

export function AuthForm({ onSubmit, submitLabel, showRemember = true, showForgot = true }: AuthFormProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ identifier, password, remember });
      }}
      className="space-y-6"
    >
      <div className="grid gap-5">
        <label className="space-y-2 text-sm font-medium text-[var(--text-secondary)]">
          Email or mobile number
          <input
            type="text"
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            placeholder="name@school.org or +1 555 123 4567"
            className="w-full rounded-3xl border border-[var(--border)] bg-[var(--background)]/90 px-4 py-3 text-[var(--foreground)] shadow-sm outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
          />
        </label>

        <label className="space-y-2 text-sm font-medium text-[var(--text-secondary)]">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            className="w-full rounded-3xl border border-[var(--border)] bg-[var(--background)]/90 px-4 py-3 text-[var(--foreground)] shadow-sm outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
          />
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {showRemember && (
          <label className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-4 w-4 rounded border-[var(--border)] bg-[var(--background)] text-cyan-500 focus:ring-cyan-300"
            />
            Remember me
          </label>
        )}
        {showForgot && (
          <a href="/forgot-password" className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-100">
            Forgot password?
          </a>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5"
      >
        {submitLabel}
      </button>
    </form>
  );
}
