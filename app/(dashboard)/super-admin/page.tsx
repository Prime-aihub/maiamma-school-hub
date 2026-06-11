'use client'

import Link from 'next/link';
import { AvatarMenu } from '../../components/auth/AvatarMenu';

export default function SuperAdminDashboard() {
  return (
    <main className="min-h-screen bg-[var(--background)] p-6 text-[var(--foreground)]">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col gap-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.4)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Super admin dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold">Enterprise school administration</h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">Manage multi-school settings, security controls, user roles, and cross-campus analytics.</p>
          </div>
          <AvatarMenu name="Zain" email="zain@maiamma.org" onLogout={() => window.location.assign('/login')} />
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <Link href="#" className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-sm shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-1">
            <p className="font-semibold text-[var(--foreground)]">Organization settings</p>
            <p className="mt-3 text-[var(--text-secondary)]">Configure schools, permissions, and super-admin policies across the network.</p>
          </Link>
          <Link href="#" className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-sm shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-1">
            <p className="font-semibold text-[var(--foreground)]">Security dashboard</p>
            <p className="mt-3 text-[var(--text-secondary)]">Review login activity, device management, and two-factor access controls.</p>
          </Link>
          <Link href="#" className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-sm shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-1">
            <p className="font-semibold text-[var(--foreground)]">Global insights</p>
            <p className="mt-3 text-[var(--text-secondary)]">Track platform adoption, usage trends, and enterprise readiness scores.</p>
          </Link>
        </section>
      </div>
    </main>
  );
}
