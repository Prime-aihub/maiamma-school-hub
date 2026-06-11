'use client'

import Link from 'next/link';
import { AvatarMenu } from '../../components/auth/AvatarMenu';

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-[var(--background)] p-6 text-[var(--foreground)]">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col gap-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.4)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">School admin dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold">Operational control for your campus</h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">Manage staff, attendance, transport, announcements, and school analytics.</p>
          </div>
          <AvatarMenu name="Mr. Ali" email="ali@school.org" onLogout={() => window.location.assign('/login')} />
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <Link href="#" className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-sm shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-1">
            <p className="font-semibold text-[var(--foreground)]">School analytics</p>
            <p className="mt-3 text-[var(--text-secondary)]">View attendance, enrollment, and engagement metrics at a glance.</p>
          </Link>
          <Link href="#" className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-sm shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-1">
            <p className="font-semibold text-[var(--foreground)]">Announcements</p>
            <p className="mt-3 text-[var(--text-secondary)]">Create school-wide news, events, and emergency notifications.</p>
          </Link>
          <Link href="#" className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-sm shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-1">
            <p className="font-semibold text-[var(--foreground)]">Transport & safety</p>
            <p className="mt-3 text-[var(--text-secondary)]">Monitor daily transport routes, schedules, and student safety checks.</p>
          </Link>
        </section>
      </div>
    </main>
  );
}
