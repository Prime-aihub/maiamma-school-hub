'use client'

import { DashboardShell } from '../../components/dashboard/DashboardShell';
import { AvatarMenu } from '../../components/auth/AvatarMenu';
import { KpiCard } from '../../components/dashboard/KpiCard';
import { StatChart } from '../../components/dashboard/StatChart';
import { InfoCard } from '../../components/dashboard/InfoCard';
import { Badge } from '../../components/dashboard/Badge';
import { formatINR } from '../../lib/formatters';
import { useMessages } from '../../hooks/useMessages';

const attendanceTrend = [10, 15, 22, 18, 24, 28, 26, 29, 30, 28, 30];
const progressTrend = [8, 12, 15, 18, 20, 23, 28, 32, 34, 37, 40];

export default function ParentDashboard() {
  const messages = useMessages();
  const dashboard = messages.dashboard;

  return (
    <DashboardShell currentPage="/parent">
      <div className="space-y-8">
        <section className="grid gap-6 xl:grid-cols-[1.3fr_0.85fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-24 w-24 rounded-[2rem] bg-[radial-gradient(circle,_rgba(56,189,248,0.2),transparent_55%)] p-2 shadow-[0_20px_50px_-20px_rgba(56,189,248,0.35)]">
                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=140&q=80" alt="Student avatar" className="h-full w-full rounded-[1.5rem] object-cover" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">{dashboard.profile.sectionLabel}</p>
                    <h2 className="mt-3 text-3xl font-semibold text-[var(--foreground)]">{dashboard.profile.studentName}</h2>
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">{dashboard.profile.studentInfo}</p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{dashboard.profile.campus}</p>
                  </div>
                </div>
                <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--background)]/80 px-5 py-4 text-center shadow-[0_20px_50px_-30px_rgba(15,23,42,0.4)]">
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.profile.guardian}</p>
                  <p className="mt-2 text-xl font-semibold text-[var(--foreground)]">{dashboard.profile.guardian}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-4 text-center">
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.profile.section}</p>
                  <p className="mt-2 text-xl font-semibold text-[var(--foreground)]">B</p>
                </div>
                <div className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-4 text-center">
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.profile.class}</p>
                  <p className="mt-2 text-xl font-semibold text-[var(--foreground)]">7</p>
                </div>
                <div className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-4 text-center">
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.profile.roll}</p>
                  <p className="mt-2 text-xl font-semibold text-[var(--foreground)]">24</p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl" id="attendance">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.attendanceCard.sectionLabel}</p>
                    <h3 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{dashboard.attendanceCard.title}</h3>
                  </div>
                  <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">{dashboard.attendanceCard.badge}</span>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[1.75rem] bg-[var(--background)]/90 p-4 text-center">
                    <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.attendanceCard.percentLabel}</p>
                    <p className="mt-3 text-3xl font-semibold text-[var(--foreground)]">96.4%</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-[var(--background)]/90 p-4 text-center">
                    <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.attendanceCard.streakLabel}</p>
                    <p className="mt-3 text-3xl font-semibold text-[var(--foreground)]">18 days</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-[var(--background)]/90 p-4 text-center">
                    <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.attendanceCard.absentLabel}</p>
                    <p className="mt-3 text-3xl font-semibold text-[var(--foreground)]">2 days</p>
                  </div>
                </div>
                <div className="mt-6 h-44 overflow-hidden rounded-[1.75rem] bg-slate-950/5 p-4">
                  <div className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.attendanceCard.trendLabel}</div>
                  <div className="mt-4 h-32 w-full">
                    <svg viewBox="0 0 100 40" className="h-full w-full">
                      <polyline
                        fill="none"
                        stroke="url(#attendanceGradient)"
                        strokeWidth="4"
                        points={attendanceTrend.map((point, index) => `${index * 10},${40 - point}`).join(' ')}
                      />
                      <defs>
                        <linearGradient id="attendanceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#22d3ee" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.homeworkCard.sectionLabel}</p>
                    <h3 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{dashboard.homeworkCard.title}</h3>
                  </div>
                  <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-violet-200">{dashboard.homeworkCard.itemsLabel}</span>
                </div>
                <div className="mt-6 space-y-4">
                  {dashboard.homeworkCard.homeworkItems.map((item) => (
                    <div key={item.title} className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[var(--foreground)]">{item.title}</p>
                          <p className="mt-1 text-sm text-[var(--text-secondary)]">{item.subject}</p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ${item.status === dashboard.homeworkCard.pendingStatus ? 'bg-amber-400/10 text-amber-200' : 'bg-emerald-400/10 text-emerald-200'}`}>
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-[var(--text-secondary)]">{dashboard.homeworkCard.duePrefix} {item.due}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {dashboard.kpiCards.map((card) => (
                <KpiCard key={card.label} label={card.label} value={card.value} icon="📝" delta={card.delta} trend={card.trend} />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.transportCard.sectionLabel}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{dashboard.transportCard.title}</h3>
                </div>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">{dashboard.transportCard.badge}</span>
              </div>
              <div className="mt-6 rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">{dashboard.transportCard.driverLabel}</p>
                    <p className="mt-2 font-semibold text-[var(--foreground)]">Arif Khan</p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">Bus #18 • {dashboard.transportCard.routeInfoLabel} A</p>
                  </div>
                  <div className="rounded-[1.5rem] bg-emerald-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200">{dashboard.transportCard.etaLabel}</div>
                </div>
                <div className="mt-6 grid gap-3 text-sm text-[var(--text-secondary)]">
                  <div className="rounded-[1.5rem] bg-slate-950/5 p-3">
                    <p className="font-semibold text-[var(--foreground)]">{dashboard.transportCard.nextStopLabel}</p>
                    <p className="mt-1">Gateway Street</p>
                  </div>
                  <div className="rounded-[1.5rem] bg-slate-950/5 p-3">
                    <p className="font-semibold text-[var(--foreground)]">{dashboard.transportCard.routeLabel}</p>
                    <p className="mt-1">Main Campus → North Gate → Home</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.aiAssistant.sectionLabel}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{dashboard.aiAssistant.title}</h3>
                </div>
                <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-violet-200">{dashboard.aiAssistant.status}</span>
              </div>
              <div className="mt-6 space-y-4">
                <p className="text-sm text-[var(--text-secondary)]">{dashboard.aiAssistant.description}</p>
                <button className="inline-flex rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
                  {dashboard.aiAssistant.button}
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl" id="performance">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.performanceCard.sectionLabel}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{dashboard.performanceCard.title}</h3>
                </div>
                <Badge label={dashboard.performanceCard.badgeLabel} detail={dashboard.performanceCard.badgeDetail} />
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {dashboard.performanceCard.infoCards.map((card) => (
                  <InfoCard key={card.title} title={card.title} description={card.description} value={card.highlight} highlight={card.highlight} />
                ))}
              </div>
              <div className="mt-6">
                <StatChart title={dashboard.performanceCard.progressTitle} value={dashboard.performanceCard.progressChange} change={dashboard.performanceCard.progressChange} points={progressTrend} />
              </div>
            </div>

            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl" id="communication">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.communication.sectionLabel}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{dashboard.communication.title}</h3>
                </div>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">{dashboard.communication.unreadLabel}</span>
              </div>
              <div className="mt-6 space-y-4">
                {dashboard.communication.messages.map((message) => (
                  <div key={message.author} className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-[var(--foreground)]">{message.author}</p>
                        <p className="text-sm text-[var(--text-secondary)]">{message.role}</p>
                      </div>
                      <span className="text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">{dashboard.communication.newLabel}</span>
                    </div>
                    <p className="mt-3 text-sm text-[var(--text-secondary)]">{message.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl" id="announcements">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.announcements.sectionLabel}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{dashboard.announcements.title}</h3>
                </div>
                <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-amber-200">{dashboard.announcements.alertsLabel}</span>
              </div>
              <div className="mt-6 space-y-4">
                {dashboard.announcements.notes.map((note) => (
                  <div key={note.title} className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-4">
                    <p className="text-sm font-semibold text-[var(--foreground)]">{note.title}</p>
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">{note.note}</p>
                    <span className="mt-3 inline-flex rounded-full bg-slate-900/10 px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">{note.type}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl" id="fees">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.fees.sectionLabel}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{dashboard.fees.title}</h3>
                </div>
                <span className="rounded-full bg-rose-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-rose-200">{dashboard.fees.dueStatus}</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.75rem] bg-[var(--background)]/90 p-5">
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.fees.paidLabel}</p>
                  <p className="mt-2 text-2xl font-semibold text-[var(--foreground)]">{formatINR(4520)}</p>
                </div>
                <div className="rounded-[1.75rem] bg-[var(--background)]/90 p-5">
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.fees.pendingLabel}</p>
                  <p className="mt-2 text-2xl font-semibold text-[var(--foreground)]">{formatINR(720)}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
                  {dashboard.fees.payNow}
                </button>
                <button className="inline-flex w-full items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)]/90 px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-white/10">
                  {dashboard.fees.downloadReceipt}
                </button>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)] backdrop-blur-xl" id="marketplace">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.26em] text-[var(--text-muted)]">{dashboard.marketplace.sectionLabel}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{dashboard.marketplace.title}</h3>
                </div>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">{dashboard.marketplace.topPicks}</span>
              </div>
              <div className="mt-6 space-y-4">
                {dashboard.marketplace.items.map((item) => (
                  <div key={item.name} className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--background)]/90 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-[var(--foreground)]">{item.name}</p>
                        <p className="mt-1 text-sm text-[var(--text-secondary)]">{item.description}</p>
                      </div>
                      <p className="font-semibold text-[var(--foreground)]">{formatINR(item.name === 'Uniform set' || item.name === 'युनिफ़ॉर्म सेट' || item.name === 'युनिफॉर्म सेट' ? 6500 : item.name.includes('Backpack') || item.name.includes('बॅकपॅक') ? 4200 : 1800)}</p>
                    </div>
                    <button className="mt-4 inline-flex rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20">
                      {item.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
