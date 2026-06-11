'use client'

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AuthForm } from '../../components/auth/AuthForm';
import { AuthShell } from '../../components/auth/AuthShell';
import { RoleCard } from '../../components/auth/RoleCard';

const roles = [
  {
    id: 'parent',
    name: 'Parent',
    description: 'Access attendance, homework, updates, and parent communication tools.',
    icon: '👨‍👩‍👧',
  },
  {
    id: 'student',
    name: 'Student',
    description: 'Track assignments, grades, learning goals, and achievement badges.',
    icon: '🎒',
  },
  {
    id: 'teacher',
    name: 'Teacher',
    description: 'Manage lessons, feedback, reports, and classroom workflows.',
    icon: '🧑‍🏫',
  },
  {
    id: 'admin',
    name: 'School Admin',
    description: 'Oversee operations, announcements, transport, and school analytics.',
    icon: '🏫',
  },
  {
    id: 'super-admin',
    name: 'Super Admin',
    description: 'Control enterprise settings, security, and cross-school administration.',
    icon: '🛡️',
  },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState('parent');
  const [submittedRole, setSubmittedRole] = useState<string | null>(null);

  const selectedRoleData = useMemo(() => roles.find((role) => role.id === selectedRole), [selectedRole]);

  return (
    <AuthShell
      title="Welcome back to MAIAMMA"
      subtitle="Secure access for parents, students, teachers, and school admins with a premium login experience."
    >
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="space-y-8">
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
            <div className="mb-6 flex items-center gap-4 rounded-3xl bg-cyan-400/10 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400/20 text-xl text-cyan-200">🔐</div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Choose your role</p>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">Select the experience that fits your school role before you sign in.</p>
              </div>
            </div>

            <div className="grid gap-4">
              {roles.map((role) => (
                <RoleCard
                  key={role.id}
                  role={role.name}
                  description={role.description}
                  icon={role.icon}
                  selected={selectedRole === role.id}
                  onSelect={() => setSelectedRole(role.id)}
                />
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">Access type</p>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">Use email or mobile number and your secure password to log in.</p>
              </div>
              <span className="text-xs uppercase tracking-[0.28em] text-[var(--text-muted)]">Role: {selectedRoleData?.name}</span>
            </div>
            <AuthForm
              submitLabel="Continue to dashboard"
              onSubmit={() => setSubmittedRole(selectedRole)}
            />
            {submittedRole && (
              <div className="mt-6 rounded-[1.75rem] border border-cyan-300/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
                Login simulated for <span className="font-semibold">{selectedRoleData?.name}</span>. After backend hookup, route to <span className="font-semibold">/{selectedRole}</span>.
              </div>
            )}
          </div>
        </section>

        <section className="space-y-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
          <div className="space-y-5 rounded-[2rem] bg-[#0f172a]/80 p-6">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-200">Premium login experience</p>
            <h2 className="text-2xl font-semibold text-white">A futuristic gateway for school communities.</h2>
            <p className="text-sm leading-7 text-[var(--text-secondary)]">A modern auth experience that feels high-end and approachable, with polished motion, glassy surfaces, and fast access for every role.</p>
          </div>

          <div className="grid gap-4 rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/80 p-5">
            <div className="flex items-center gap-3 rounded-3xl bg-cyan-400/10 p-4">
              <span className="text-xl">✨</span>
              <p className="text-sm text-[var(--text-secondary)]">Secure login flow built for school admins and family teams.</p>
            </div>
            <div className="flex items-center gap-3 rounded-3xl bg-violet-500/10 p-4">
              <span className="text-xl">⚡</span>
              <p className="text-sm text-[var(--text-secondary)]">Onboarding designed around roles: parent, student, teacher, admin, and super-admin.</p>
            </div>
            <div className="flex items-center gap-3 rounded-3xl bg-slate-900/10 p-4">
              <span className="text-xl">🔒</span>
              <p className="text-sm text-[var(--text-secondary)]">Ready for future 2FA, activity logs, and device management screens.</p>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)]/80 p-5">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Need help?</p>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">If you forgot your password or need account help, our reset flow is ready to guide you back in.</p>
            <Link href="/forgot-password" className="mt-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-white/15">
              Reset password
            </Link>
          </div>
        </section>
      </div>
    </AuthShell>
  );
}
