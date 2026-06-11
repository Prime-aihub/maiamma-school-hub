'use client'

import Link from 'next/link';
import { AuthShell } from '../../../components/auth/AuthShell';

export default function TwoFactorPage() {
  return (
    <AuthShell
      title="Two-factor authentication"
      subtitle="Add an extra layer of security with one-time codes for sign-in and sensitive account actions."
    >
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-8 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
          <div className="space-y-6">
            <div className="rounded-[1.75rem] bg-cyan-400/10 p-5">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Secure your account</p>
              <p className="mt-3 text-sm text-[var(--text-secondary)]">Enter the one-time code from your authenticator app or SMS to continue.</p>
            </div>
            <label className="space-y-2 text-sm font-medium text-[var(--text-secondary)]">
              Authentication code
              <input
                type="text"
                placeholder="123 456"
                className="w-full rounded-3xl border border-[var(--border)] bg-[var(--background)]/90 px-4 py-3 text-[var(--foreground)] shadow-sm outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
              />
            </label>
            <button
              type="button"
              className="inline-flex rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
            >
              Verify code
            </button>
            <p className="text-sm text-[var(--text-secondary)]">Didn’t receive a code? <Link href="#" className="font-semibold text-cyan-300 hover:text-cyan-100">Resend</Link></p>
          </div>
        </div>
      </div>
    </AuthShell>
  );
}
