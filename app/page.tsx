'use client'

import { useMessages } from './hooks/useMessages';
import { LanguageSelector } from './components/LanguageSelector';

const portalAccents = [
  'from-cyan-400 via-slate-600 to-violet-500',
  'from-violet-500 via-cyan-400 to-slate-800',
  'from-slate-400 via-cyan-400 to-purple-500',
  'from-cyan-400 via-purple-500 to-fuchsia-400',
];

export default function Home() {
  const messages = useMessages();
  const hero = messages.home.hero;
  const featureSection = messages.home.featureSection;
  const portalSection = messages.home.portalSection;
  const journeySection = messages.home.journeySection;
  const insightsSection = messages.home.insightsSection;
  const footer = messages.home.footer;
  const navItems = [
    { key: 'features', href: '#features' as const },
    { key: 'portals', href: '#portals' as const },
    { key: 'insights', href: '#stats' as const },
  ] as const;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)] transition-colors duration-700">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),_transparent_45%),radial-gradient(circle_at_top_right,_rgba(168,85,247,0.16),_transparent_35%)] opacity-80" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle_at_bottom_left,_rgba(168,85,247,0.18),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(56,189,248,0.16),_transparent_40%)] opacity-80" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-14 px-6 py-8 sm:px-8 lg:px-12">
        <header className="relative z-10 flex flex-col gap-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-5 shadow-[0_30px_80px_-48px_rgba(15,23,42,0.65)] backdrop-blur-xl transition duration-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300/90">{messages.home.brandLine}</p>
            <p className="max-w-md text-sm leading-6 text-[var(--text-secondary)] sm:max-w-none">
              {messages.home.brandSubheading}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <nav className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
              {navItems.map((item) => (
                <a key={item.key} href={item.href} className="transition hover:text-[var(--foreground)]">
                  {messages.nav[item.key]}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <span className="text-[var(--text-secondary)] text-sm font-semibold">{messages.nav.language}:</span>
              <LanguageSelector />
            </div>
          </div>
        </header>

        <section className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_60px_120px_-60px_rgba(0,0,0,0.65)] backdrop-blur-xl transition duration-500 sm:p-10 lg:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.2),_transparent_30%)] opacity-80" />
          <div className="relative grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-7">
              <span className="inline-flex rounded-full bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200 ring-1 ring-cyan-400/20">
                {hero.badge}
              </span>
              <div className="space-y-5">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
                  {hero.title}
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
                  {hero.description}
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#features"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 px-6 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition duration-300 hover:scale-[1.02]"
                >
                  {hero.primaryCta}
                </a>
                <a
                  href="#stats"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-6 text-sm font-semibold text-[var(--foreground)] transition duration-300 hover:border-cyan-400/40 hover:bg-white/10"
                >
                  {hero.secondaryCta}
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {hero.stats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)]/80 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-[var(--surface)]/95"
                  >
                    <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">{item.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-[var(--foreground)]">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/10 bg-[#061124]/95 p-8 shadow-[0_30px_80px_-30px_rgba(14,165,233,0.35)] ring-1 ring-white/5 sm:p-10">
              <div className="absolute -left-10 top-8 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />
              <div className="absolute -right-10 bottom-10 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl" />
              <span className="text-sm uppercase tracking-[0.24em] text-cyan-200/75">{hero.panelBadge}</span>
              <h2 className="mt-5 text-3xl font-semibold text-[var(--foreground)]">{hero.panelTitle}</h2>
              <p className="mt-4 text-[var(--text-secondary)]">{hero.panelDescription}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {hero.panelHighlights.map((item) => (
                  <div key={item.label} className="rounded-3xl border border-[var(--border)] bg-white/5 p-4 backdrop-blur-xl">
                    <p className="text-sm uppercase tracking-[0.22em] text-[var(--text-muted)]">{item.label}</p>
                    <p className="mt-2 text-lg font-semibold text-[var(--foreground)]">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="space-y-8">
          <div className="space-y-4 text-center md:max-w-2xl md:mx-auto">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">{featureSection.smallLabel}</p>
            <h2 className="text-3xl font-semibold text-[var(--foreground)] sm:text-4xl">{featureSection.heading}</h2>
            <p className="text-[var(--text-secondary)]">{featureSection.description}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featureSection.features.map((feature) => (
              <div
                key={feature}
                className="group relative overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)]/80 p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-[var(--surface)]/95"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-400 opacity-80" />
                <p className="relative text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">{featureSection.featureLabel}</p>
                <h3 className="mt-4 text-xl font-semibold text-[var(--foreground)]">{feature}</h3>
                <p className="mt-3 text-[var(--text-secondary)]">{featureSection.cardDescription}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="portals" className="grid gap-6 lg:grid-cols-2">
          {portalSection.cards.map((portal, index) => (
            <div
              key={portal.title}
              className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 backdrop-blur-xl shadow-[0_40px_90px_-60px_rgba(15,23,42,0.9)] transition duration-300 hover:-translate-y-1"
            >
              <div className={`inline-flex rounded-full bg-gradient-to-r ${portalAccents[index]} px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-950 shadow-sm shadow-slate-950/10`}>
                {portal.title}
              </div>
              <p className="mt-5 text-lg font-semibold text-[var(--foreground)]">{portal.description}</p>
              <ul className="mt-6 space-y-3 text-[var(--text-secondary)]">
                {portal.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="space-y-8">
          <div className="space-y-4 text-center md:max-w-2xl md:mx-auto">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">{journeySection.smallLabel}</p>
            <h2 className="text-3xl font-semibold text-[var(--foreground)] sm:text-4xl">{journeySection.heading}</h2>
            <p className="text-[var(--text-secondary)]">{journeySection.description}</p>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            {journeySection.journeys.map((journey) => (
              <div key={journey.title} className="group overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-[0_35px_80px_-50px_rgba(15,23,42,0.75)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_45px_100px_-55px_rgba(15,23,42,0.85)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400/10 text-2xl text-cyan-200 shadow-inner shadow-cyan-500/10">{journey.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--foreground)]">{journey.title}</h3>
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">{journey.description}</p>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  {journey.points.map((point) => (
                    <div key={point} className="flex items-start gap-3 text-sm text-slate-300">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                      <span className="text-[var(--text-secondary)]">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="stats"
          className="grid gap-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_50px_120px_-70px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-10 lg:grid-cols-[1fr_0.9fr]"
        >
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">{insightsSection.smallLabel}</p>
            <h2 className="text-3xl font-semibold text-[var(--foreground)] sm:text-4xl">{insightsSection.heading}</h2>
            <p className="max-w-xl text-[var(--text-secondary)]">{insightsSection.description}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {insightsSection.metrics.map((stat) => (
                <div key={stat.label} className={`rounded-3xl border border-[var(--border)] p-5 ${stat.accent}`}>
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">{stat.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-[var(--foreground)]">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {insightsSection.stats.map((metric) => (
              <div key={metric.label} className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6">
                <p className="text-4xl font-semibold text-[var(--foreground)]">{metric.value}</p>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-slate-300 shadow-[0_35px_90px_-60px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-10">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-semibold text-[var(--foreground)]">{footer.title}</p>
              <p className="mt-3 max-w-md text-sm leading-6 text-[var(--text-secondary)]">{footer.description}</p>
            </div>
            <div className="grid gap-4 sm:items-end">
              <a className="inline-flex items-center rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/15" href="#">
                {footer.requestDemo}
              </a>
              <p className="text-sm text-[var(--text-muted)]">{footer.trustedBy}</p>
            </div>
          </div>
          <div className="mt-8 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex sm:items-center sm:justify-between">
            <p className="text-[var(--text-muted)]">{footer.copyright}</p>
            <div className="flex flex-wrap gap-4">
              {footer.links.map((link) => (
                <a key={link.label} href={link.href} className="transition hover:text-[var(--foreground)]">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
