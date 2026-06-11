'use client'

import { ReactNode } from 'react';

interface AuthShellProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export function AuthShell({ children, title, subtitle }: AuthShellProps) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),_transparent_28%),var(--background)] text-[var(--foreground)]">
      <div className="relative isolate overflow-hidden px-6 py-10 sm:px-10 lg:px-14">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(168,85,247,0.15),_transparent_30%)] opacity-90" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(circle_at_bottom_left,_rgba(168,85,247,0.16),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(56,189,248,0.16),_transparent_32%)] opacity-80" />
        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
          <div className="w-full rounded-[2.5rem] border border-[var(--border)] bg-[var(--surface)]/95 p-8 shadow-[0_40px_120px_-50px_rgba(15,23,42,0.65)] backdrop-blur-3xl sm:p-10 lg:p-14">
            <div className="mb-8 grid gap-3 text-center sm:mb-10">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300/90">MAIAMMA School Hub</p>
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">{title}</h1>
              <p className="mx-auto max-w-2xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
