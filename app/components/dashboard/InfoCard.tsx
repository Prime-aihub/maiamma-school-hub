'use client'

interface InfoCardProps {
  title: string;
  description: string;
  value: string;
  highlight?: string;
}

export function InfoCard({ title, description, value, highlight }: InfoCardProps) {
  return (
    <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl transition hover:-translate-y-1">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{title}</p>
        </div>
        {highlight ? <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">{highlight}</span> : null}
      </div>
      <p className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{value}</p>
      <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">{description}</p>
    </div>
  );
}
