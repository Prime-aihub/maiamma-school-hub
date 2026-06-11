'use client'

import { useState } from 'react';
import Link from 'next/link';
import { AuthForm } from '../../components/auth/AuthForm';
import { AuthShell } from '../../components/auth/AuthShell';

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your email or mobile number and we’ll send a recovery link to your account."
    >
      <div className="mx-auto max-w-3xl space-y-8">
        {!submitted ? (
          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-8 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
            <div className="mb-6 rounded-[1.75rem] bg-cyan-400/10 p-5 text-sm text-[var(--foreground)]">
              <p className="font-semibold">Lost access?</p>
              <p className="mt-2 text-[var(--text-secondary)]">We’ll send a secure link that lets you reset your password in minutes.</p>
            </div>
            <AuthForm
              submitLabel="Send reset link"
              showRemember={false}
              showForgot={false}
              onSubmit={() => setSubmitted(true)}
            />
          </div>
        ) : (
          <div className="rounded-[2rem] border border-cyan-300/20 bg-cyan-400/10 p-8 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
            <div className="rounded-[1.75rem] bg-[var(--surface)]/90 p-6 text-center">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Email sent</p>
              <h2 className="mt-4 text-3xl font-semibold text-[var(--foreground)]">Check your inbox</h2>
              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                We’ve sent a password reset link to the email or phone you provided. Follow the instructions to regain access.
              </p>
              <Link href="/login" className="mt-8 inline-flex rounded-full bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20">
                Return to login
              </Link>
            </div>
          </div>
        )}
      </div>
    </AuthShell>
  );
}
