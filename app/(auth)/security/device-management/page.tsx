'use client'

import { AuthShell } from '../../../components/auth/AuthShell';

const devices = [
  { name: 'MacBook Air', location: 'Karachi, PK', lastSeen: 'Today • 08:14', trusted: true },
  { name: 'iPhone 15', location: 'Lahore, PK', lastSeen: 'Yesterday • 17:42', trusted: true },
  { name: 'Surface Pro', location: 'Islamabad, PK', lastSeen: '3 days ago', trusted: false },
];

export default function DeviceManagementPage() {
  return (
    <AuthShell
      title="Device management"
      subtitle="Review and manage the devices that can access your MAIAMMA account."
    >
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-8 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
          <div className="grid gap-4">
            {devices.map((device) => (
              <div key={device.name} className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">{device.name}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{device.location}</p>
                  </div>
                  <div className="text-sm text-[var(--text-secondary)]">Last seen {device.lastSeen}</div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ${device.trusted ? 'bg-emerald-400/10 text-emerald-200' : 'bg-rose-400/10 text-rose-200'}`}>
                    {device.trusted ? 'Trusted' : 'Untrusted'}
                  </span>
                  <button className="rounded-full border border-[var(--border)] bg-white/5 px-3 py-1 text-sm text-[var(--foreground)] transition hover:bg-white/10">
                    Remove access
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AuthShell>
  );
}
