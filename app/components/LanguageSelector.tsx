'use client'

import { useContext } from 'react';
import { LanguageContext } from './LanguageProvider';
import { localeLabels, locales } from '../lib/i18n';

export function LanguageSelector() {
  const { locale, setLocale } = useContext(LanguageContext);

  return (
    <div className="relative inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3 py-2 text-sm text-[var(--text-secondary)] shadow-sm">
      <label htmlFor="language-selector" className="font-semibold text-[var(--foreground)]">
        {localeLabels[locale]}
      </label>
      <select
        id="language-selector"
        value={locale}
        onChange={(event) => setLocale(event.target.value as typeof locales[number])}
        className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none transition focus:border-cyan-400/50"
      >
        {locales.map((localeKey) => (
          <option key={localeKey} value={localeKey}>
            {localeLabels[localeKey]}
          </option>
        ))}
      </select>
    </div>
  );
}
