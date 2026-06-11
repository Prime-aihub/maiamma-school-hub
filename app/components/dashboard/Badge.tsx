'use client'

interface BadgeProps {
  label: string;
  detail: string;
}

export function Badge({ label, detail }: BadgeProps) {
  return (
    <div className="rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 shadow-[0_12px_40px_-24px_rgba(56,189,248,0.45)]">
      <p>{label}</p>
      <p className="text-xs text-[var(--text-muted)]">{detail}</p>
    </div>
  );
}
