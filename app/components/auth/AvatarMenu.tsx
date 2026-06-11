'use client'

import { useState } from 'react';

interface AvatarMenuProps {
  name: string;
  email: string;
  onLogout: () => void;
}

export function AvatarMenu({ name, email, onLogout }: AvatarMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] border border-[var(--border)] shadow-sm shadow-black/10"
        aria-label="Open account menu"
      >
        <span className="text-lg">{name.charAt(0)}</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-3 w-72 rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)]/95 p-4 text-sm shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <p className="font-semibold text-[var(--foreground)]">{name}</p>
          <p className="text-[var(--text-secondary)]">{email}</p>
          <div className="mt-4 space-y-3">
            <a href="#" className="block rounded-3xl px-3 py-2 text-[var(--text-secondary)] transition hover:bg-cyan-400/10 hover:text-[var(--foreground)]">
              Profile settings
            </a>
            <a href="#" className="block rounded-3xl px-3 py-2 text-[var(--text-secondary)] transition hover:bg-cyan-400/10 hover:text-[var(--foreground)]">
              Security center
            </a>
            <button
              type="button"
              onClick={onLogout}
              className="w-full rounded-3xl bg-cyan-400/10 px-3 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
