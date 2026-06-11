'use client'

import Link from 'next/link';
import { AuthShell } from '../../components/auth/AuthShell';

const features = [
  {
    title: 'Two-factor authentication',
    description: 'Protect your account with a second verification step for every login.',
    href: '/security/two-factor',
  },
  {
    title: 'Login activity',
    description: 'Review recent sign-ins and spot suspicious access instantly.',
    href: '/security/login-activity',
  },
  {
    title: 'Device management',
    description: 'Trust or remove devices across your account with a single click.',
    href: '/security/device-management',
  },
];

export default function SecurityOverviewPage() {
  return (
    <AuthShell
      title="Security center"
      subtitle="Manage your authentication settings, review activity, and keep your account secure."
    >
      <div className="mx-auto max-w-4xl grid gap-6 sm:grid-cols-2">
        {features.map((feature) => (
          <Link
            key={feature.title}
            href={feature.href}
            className="group rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-left shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/40"
          >
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/85">{feature.title}</p>
            <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">{feature.description}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition group-hover:text-cyan-100">
              View details <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>
    </AuthShell>
  );
}
