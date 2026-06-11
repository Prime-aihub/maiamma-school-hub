'use client'

interface AuthStepCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function AuthStepCard({ title, description, children }: AuthStepCardProps) {
  return (
    <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
      <div className="space-y-3">
        <div className="inline-flex rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
          {title}
        </div>
        <p className="text-sm leading-7 text-[var(--text-secondary)]">{description}</p>
      </div>
      <div className="mt-6">{children}</div>
    </div>
  );
}
