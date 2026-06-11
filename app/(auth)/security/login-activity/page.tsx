'use client'

import { AuthShell } from '../../../components/auth/AuthShell';

const activity = [
  { device: 'Chrome on macOS', location: 'Karachi, PK', time: 'Today • 08:14', status: 'Active' },
  { device: 'Safari on iPhone', location: 'Lahore, PK', time: 'Yesterday • 17:42', status: 'Signed out' },
  { device: 'Edge on Windows', location: 'Islamabad, PK', time: '2 days ago', status: 'Signed out' },
];

export default function LoginActivityPage() {
  return (
    <AuthShell
      title="Login activity"
      subtitle="Review recent sign-ins, devices, and trusted sessions for your account."
    >
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-8 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
          <div className="grid gap-4">
            {activity.map((entry) => (
              <div key={entry.device} className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">{entry.device}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{entry.location}</p>
                  </div>
                  <div className="text-sm text-[var(--text-secondary)]">{entry.time}</div>
                </div>
                <div className="mt-3 inline-flex rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
                  {entry.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AuthShell>
  );
}
