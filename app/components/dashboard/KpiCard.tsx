'use client'

interface KpiCardProps {
  label: string;
  value: string;
  delta?: string;
  icon: string;
  trend?: string;
}

export function KpiCard({ label, value, delta, icon, trend }: KpiCardProps) {
  return (
    <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl transition hover:-translate-y-1">
      <div className="flex items-center justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-cyan-400/10 text-2xl text-cyan-200">{icon}</div>
        {delta ? <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200">{delta}</span> : null}
      </div>
      <p className="mt-6 text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-[var(--foreground)]">{value}</p>
      {trend ? <p className="mt-3 text-sm text-[var(--text-secondary)]">{trend}</p> : null}
    </div>
  );
}
