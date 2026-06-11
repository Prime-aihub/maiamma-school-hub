'use client'

import { useState } from 'react';
import Link from 'next/link';
import { AuthShell } from '../../components/auth/AuthShell';

const schools = ['Green Valley Academy', 'Starlight Prep', 'Horizon International'];
const grades = ['KG - 2', '3 - 5', '6 - 8', '9 - 12'];

export default function FirstTimePage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [school, setSchool] = useState(schools[0]);
  const [grade, setGrade] = useState(grades[0]);

  return (
    <AuthShell
      title="Welcome to MAIAMMA"
      subtitle="Complete your profile and choose your school experience to get started." 
    >
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-8 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Onboarding</p>
              <h2 className="mt-2 text-2xl font-semibold text-[var(--foreground)]">First-time setup</h2>
            </div>
            <span className="rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200">Step {step} of 3</span>
          </div>

          {step === 1 && (
            <div className="mt-8 space-y-6">
              <p className="text-sm text-[var(--text-secondary)]">Tell us who you are so we can personalize your school experience.</p>
              <label className="space-y-2 text-sm font-medium text-[var(--text-secondary)]">
                Full name
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-3xl border border-[var(--border)] bg-[var(--background)]/90 px-4 py-3 text-[var(--foreground)] shadow-sm outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
                />
              </label>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
              >
                Continue to school selection
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="mt-8 space-y-6">
              <p className="text-sm text-[var(--text-secondary)]">Choose the school you’re joining and the appropriate grade range.</p>
              <label className="space-y-2 text-sm font-medium text-[var(--text-secondary)]">
                School name
                <select
                  value={school}
                  onChange={(event) => setSchool(event.target.value)}
                  className="w-full rounded-3xl border border-[var(--border)] bg-[var(--background)]/90 px-4 py-3 text-[var(--foreground)] shadow-sm outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
                >
                  {schools.map((option) => (
                    <option key={option} value={option} className="bg-[var(--background)] text-[var(--foreground)]">
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 text-sm font-medium text-[var(--text-secondary)]">
                Class / grade
                <select
                  value={grade}
                  onChange={(event) => setGrade(event.target.value)}
                  className="w-full rounded-3xl border border-[var(--border)] bg-[var(--background)]/90 px-4 py-3 text-[var(--foreground)] shadow-sm outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
                >
                  {grades.map((option) => (
                    <option key={option} value={option} className="bg-[var(--background)] text-[var(--foreground)]">
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex rounded-full border border-[var(--border)] bg-white/5 px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-white/10"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                >
                  Continue to profile completion
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="mt-8 space-y-6">
              <p className="text-sm text-[var(--text-secondary)]">Almost done — review your profile details before you launch into the dashboard.</p>
              <div className="space-y-3 rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-5">
                <p className="text-sm text-[var(--text-secondary)]">Name</p>
                <p className="font-semibold text-[var(--foreground)]">{name || 'Guest User'}</p>
                <p className="text-sm text-[var(--text-secondary)]">School</p>
                <p className="font-semibold text-[var(--foreground)]">{school}</p>
                <p className="text-sm text-[var(--text-secondary)]">Grade / Class</p>
                <p className="font-semibold text-[var(--foreground)]">{grade}</p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex rounded-full border border-[var(--border)] bg-white/5 px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-white/10"
                >
                  Back
                </button>
                <Link
                  href="/parent"
                  className="inline-flex rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                >
                  Finish setup
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </AuthShell>
  );
}
