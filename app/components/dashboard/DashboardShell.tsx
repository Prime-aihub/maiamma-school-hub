'use client'

import { ReactNode } from 'react';
import Link from 'next/link';
import { LanguageSelector } from '../LanguageSelector';
import { useMessages } from '../../hooks/useMessages';

interface DashboardShellProps {
  children: ReactNode;
  currentPage: string;
}

export function DashboardShell({ children, currentPage }: DashboardShellProps) {
  const messages = useMessages();
  const navItems = [
    { label: messages.dashboard.shell.nav.overview, href: '/parent' },
    { label: messages.dashboard.shell.nav.attendance, href: '/parent#attendance' },
    { label: messages.dashboard.shell.nav.homework, href: '/parent#homework' },
    { label: messages.dashboard.shell.nav.messages, href: '/parent#communication' },
    { label: messages.dashboard.shell.nav.security, href: '/security' },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),_transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),_transparent_25%),var(--background)] text-[var(--foreground)]">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/90">{messages.dashboard.shell.title}</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{messages.dashboard.shell.subtitle}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]/85 px-4 py-2 text-sm text-[var(--text-secondary)] sm:inline-flex">
              {messages.dashboard.shell.schoolLabel}: <span className="ml-2 font-semibold text-[var(--foreground)]">Aurora Heights</span>
            </div>
            <div className="flex items-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/85 px-3 py-2 text-sm text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--foreground)]">{messages.dashboard.shell.languageLabel}</span>
              <LanguageSelector />
            </div>
            <Link href="/security" className="inline-flex h-11 items-center justify-center rounded-full bg-cyan-400/10 px-4 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20">
              {messages.dashboard.shell.securityCenter}
            </Link>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[280px_1fr]">
          <aside className="space-y-5 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-5 shadow-[0_35px_100px_-70px_rgba(15,23,42,0.65)] backdrop-blur-xl">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-[var(--text-muted)]">{messages.dashboard.shell.quickActions.label}</p>
              <div className="space-y-3">
                <Link href="#homework" className="block rounded-3xl border border-[var(--border)] bg-[var(--background)]/80 px-4 py-3 text-sm text-[var(--foreground)] transition hover:bg-white/10">
                  {messages.dashboard.shell.quickActions.homework}
                </Link>
                <Link href="#attendance" className="block rounded-3xl border border-[var(--border)] bg-[var(--background)]/80 px-4 py-3 text-sm text-[var(--foreground)] transition hover:bg-white/10">
                  {messages.dashboard.shell.quickActions.attendance}
                </Link>
                <Link href="#communication" className="block rounded-3xl border border-[var(--border)] bg-[var(--background)]/80 px-4 py-3 text-sm text-[var(--foreground)] transition hover:bg-white/10">
                  {messages.dashboard.shell.quickActions.communication}
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-[var(--text-muted)]">{messages.dashboard.shell.nav.overview}</p>
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`block rounded-3xl px-4 py-3 text-sm transition ${currentPage === item.href ? 'bg-cyan-400/10 text-cyan-200' : 'text-[var(--text-secondary)] hover:bg-white/10 hover:text-[var(--foreground)]'}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/80 p-5 text-sm">
              <p className="font-semibold text-[var(--foreground)]">{messages.dashboard.shell.helpTitle}</p>
              <p className="mt-2 text-[var(--text-secondary)]">{messages.dashboard.shell.helpDescription}</p>
            </div>
          </aside>

          <div>
            <div className="hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-4 text-sm shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:block">
              <p className="text-[var(--text-secondary)]">{messages.dashboard.shell.welcomeBack}</p>
              <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">Sarah Malik</p>
            </div>
            {children}
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-[var(--border)] bg-[var(--surface)]/95 p-3 shadow-[0_-20px_60px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl sm:hidden">
        <div className="grid grid-cols-4 gap-2">
          {navItems.slice(0, 4).map((item) => (
            <a key={item.href} href={item.href} className="rounded-3xl bg-[var(--background)]/90 px-3 py-2 text-center text-xs font-semibold text-[var(--foreground)] transition hover:bg-white/15">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
