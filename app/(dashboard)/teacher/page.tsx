'use client'

import Link from 'next/link';
import { AvatarMenu } from '../../components/auth/AvatarMenu';

export default function TeacherDashboard() {
  return (
    <main className="min-h-screen bg-[var(--background)] p-6 text-[var(--foreground)]">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col gap-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.4)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Teacher dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold">Your classroom operations hub</h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">Plan lessons, publish feedback, and keep parent communication on track.</p>
          </div>
          <AvatarMenu name="Ms. Khan" email="khan@school.org" onLogout={() => window.location.assign('/login')} />
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <Link href="#" className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-sm shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-1">
            <p className="font-semibold text-[var(--foreground)]">Lesson planner</p>
            <p className="mt-3 text-[var(--text-secondary)]">Organize classes and align resources with student goals.</p>
          </Link>
          <Link href="#" className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-sm shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-1">
            <p className="font-semibold text-[var(--foreground)]">Attendance</p>
            <p className="mt-3 text-[var(--text-secondary)]">Track attendance quickly and share summaries with families.</p>
          </Link>
          <Link href="#" className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-sm shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] transition hover:-translate-y-1">
            <p className="font-semibold text-[var(--foreground)]">Reports</p>
            <p className="mt-3 text-[var(--text-secondary)]">Publish student progress updates and assessment summaries.</p>
          </Link>
        </section>
      </div>
    </main>
  );
}
