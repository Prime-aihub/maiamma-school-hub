'use client'

interface RoleCardProps {
  role: string;
  description: string;
  icon: string;
  selected: boolean;
  onSelect: () => void;
}

export function RoleCard({ role, description, icon, selected, onSelect }: RoleCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative flex flex-col gap-4 rounded-[2rem] border p-6 text-left transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/70 ${
        selected
          ? 'border-cyan-300/70 bg-cyan-400/10 shadow-[0_24px_60px_-42px_rgba(56,189,248,0.45)]'
          : 'border-[var(--border)] bg-[var(--surface)]/70 hover:border-cyan-300/40 hover:bg-white/10'
      }`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-400/10 text-2xl text-cyan-200 shadow-inner shadow-cyan-500/10">
        {icon}
      </div>
      <div>
        <p className="text-lg font-semibold text-[var(--foreground)]">{role}</p>
        <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">{description}</p>
      </div>
      <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 opacity-0 transition group-hover:opacity-100">
        Select role <span aria-hidden="true">→</span>
      </span>
    </button>
  );
}
