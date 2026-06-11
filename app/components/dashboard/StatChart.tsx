'use client'

interface StatChartProps {
  title: string;
  value: string;
  change: string;
  points: number[];
}

export function StatChart({ title, value, change, points }: StatChartProps) {
  return (
    <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-[var(--foreground)]">{value}</p>
        </div>
        <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200">{change}</span>
      </div>
      <div className="mt-6 h-24 w-full overflow-hidden rounded-[1.5rem] bg-slate-950/5">
        <svg viewBox="0 0 100 30" className="h-full w-full">
          <polyline
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="4"
            points={points.map((point, index) => `${index * (100 / (points.length - 1))},${30 - point}`).join(' ')}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
