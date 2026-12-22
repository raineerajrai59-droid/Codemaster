import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Bug, Flame, History, Target } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { Button, DifficultyBadge, LangBadge, ProgressBar, Spinner } from '../components/ui/Primitives';
import { apiRequest } from '../lib/api';

interface DashboardData {
  summary: {
    userName: string;
    xp: number;
    level: number;
    levelTitle: string;
    nextLevelXp: number;
    totalLearningHours: number;
    totalLearningMinutes: number;
    coursesInProgressCount: number;
    lessonsCompleted: number;
    totalLessons: number;
    challengesSolved: number;
    debuggingAccuracy: number;
    currentStreak: number;
    longestStreak: number;
    dailyGoalMinutes: number;
    todayMinutes: number;
  };
  coursesInProgress: Array<{
    id: number;
    slug: string;
    title: string;
    language: string;
    accentColor: string;
    totalLessons: number;
    completedLessons: number;
    progressPercent: number;
  }>;
  weeklyActivity: Array<{ day: string; date: string; minutes: number; xp: number }>;
  recentActivities: Array<{
    id: number;
    type: string;
    title: string;
    language: string | null;
    xpEarned: number;
    minutesSpent: number;
    createdAt: string;
  }>;
  recommendedLesson: {
    id: number;
    slug: string;
    title: string;
    language: string;
    difficulty: string;
    estimatedMinutes: number;
    xpReward: number;
    courseTitle: string;
  } | null;
  recentlyViewed: Array<{
    id: number;
    slug: string;
    title: string;
    language: string;
    difficulty: string;
    completed: boolean;
  }>;
  bookmarkedLessons: Array<{
    id: number;
    slug: string;
    title: string;
    language: string;
    difficulty: string;
    completed: boolean;
  }>;
  badges: Array<{
    id: number;
    slug: string;
    title: string;
    description: string;
    badgeColor: string;
    xpBonus: number;
    unlocked: boolean;
  }>;
}

export function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest<DashboardData>('/dashboard')
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner label="Loading workspace..." />;
  if (!data) return <div className="p-8 text-center text-[var(--text-muted)]">Unable to load dashboard.</div>;

  const { summary } = data;
  const dailyGoalPct = Math.min(100, Math.round((summary.todayMinutes / Math.max(1, summary.dailyGoalMinutes)) * 100));

  return (
    <div className="p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto space-y-8">
      {/* Top Editorial Greeting & Goal Bar */}
      <header className="pb-6 border-b border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
            <span className="text-[var(--accent-blue)]">LV.{summary.level}</span>
            <span>·</span>
            <span>{summary.levelTitle}</span>
            <span>·</span>
            <span className="text-[var(--accent-orange)] inline-flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> {summary.currentStreak}d streak
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Welcome back, {summary.userName}
          </h1>
          <div className="flex items-center gap-3 pt-1 max-w-md">
            <Target className="w-3.5 h-3.5 text-[#70D6B0] shrink-0" />
            <div className="flex-1">
              <ProgressBar value={summary.todayMinutes} max={summary.dailyGoalMinutes} colorClass="bg-[#70D6B0]" />
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
              {summary.todayMinutes}/{summary.dailyGoalMinutes}m goal ({dailyGoalPct}%)
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {data.recommendedLesson && (
            <Link to={`/lessons/${data.recommendedLesson.slug}`}>
              <Button>
                Continue Learning <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          )}
          <Link to="/debugging">
            <Button variant="secondary">
              <Bug className="w-4 h-4 text-[#F0A36B]" /> Debugging Arena
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Asymmetric Editorial Layout */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Primary Column (8 cols) */}
        <div className="lg:col-span-8 min-w-0 space-y-8">
          {/* Active Course Progress */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Active Course Progress</h2>
              <Link to="/courses" className="text-xs font-mono text-[#6488FF] hover:underline">
                All Courses →
              </Link>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)] overflow-hidden">
              {data.coursesInProgress.map((c) => (
                <Link
                  key={c.id}
                  to={`/courses/${c.slug}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 hover:bg-[var(--bg-secondary)]/60 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <LangBadge language={c.language} />
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] truncate">{c.title}</h3>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {c.completedLessons} of {c.totalLessons} lessons
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:w-52 shrink-0">
                    <div className="flex-1">
                      <ProgressBar
                        value={c.completedLessons}
                        max={c.totalLessons}
                        colorClass={
                          c.language === 'java'
                            ? 'bg-[#F0A36B]'
                            : c.language === 'python'
                              ? 'bg-[#6488FF]'
                              : 'bg-[#70D6B0]'
                        }
                      />
                    </div>
                    <span className="font-mono text-xs text-[var(--text-primary)] w-9 text-right">
                      {c.progressPercent}%
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Weekly Learning Activity Chart */}
          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold">Weekly Learning Activity</h2>
                <p className="text-xs text-[var(--text-muted)]">Study minutes &amp; XP across the last 7 days</p>
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">7D LOG</span>
            </div>

            <div className="h-56 w-full min-w-0 overflow-hidden">
              <ResponsiveContainer width="99%" height="100%">
                <AreaChart data={data.weeklyActivity}>
                  <defs>
                    <linearGradient id="xpFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6488FF" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#6488FF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="minFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#70D6B0" stopOpacity={0.24} />
                      <stop offset="95%" stopColor="#70D6B0" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(161, 161, 170, 0.12)" />
                  <XAxis dataKey="day" stroke="#71717A" fontSize={11} />
                  <YAxis stroke="#71717A" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '8px',
                      color: 'var(--text-primary)',
                      fontSize: '12px'
                    }}
                  />
                  <Area type="monotone" dataKey="xp" name="XP" stroke="#6488FF" fill="url(#xpFill)" strokeWidth={2} />
                  <Area type="monotone" dataKey="minutes" name="Minutes" stroke="#70D6B0" fill="url(#minFill)" strokeWidth={1.75} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Recent Submissions & Activity */}
          <section className="space-y-3">
            <h2 className="font-display text-lg font-bold">Recent Activity &amp; Submissions</h2>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)] overflow-hidden">
              {data.recentActivities.length === 0 ? (
                <p className="p-5 text-xs text-[var(--text-muted)]">
                  Complete a lesson, debugging challenge, or quiz to populate your log.
                </p>
              ) : (
                data.recentActivities.map((act) => (
                  <div key={act.id} className="flex items-center justify-between gap-4 px-4 py-3 text-xs">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--text-primary)] truncate">{act.title}</p>
                      <p className="font-mono text-[11px] text-[var(--text-muted)] mt-0.5">
                        {new Date(act.createdAt).toLocaleDateString()} · {act.minutesSpent}m
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#A78BFA] shrink-0">+{act.xpEarned} XP</span>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right Compact Telemetry & Bookmarks Column (4 cols) */}
        <aside className="lg:col-span-4 min-w-0 space-y-6">
          {/* Compact Statistics Ledger */}
          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Coding Statistics
            </h2>
            <div className="divide-y divide-[var(--border-subtle)] text-sm">
              {[
                ['Total Learning Hours', `${summary.totalLearningHours}h`],
                ['Lessons Completed', `${summary.lessonsCompleted} / ${summary.totalLessons}`],
                ['Problems Solved', String(summary.challengesSolved)],
                ['Debugging Accuracy', `${summary.debuggingAccuracy}%`],
                ['Current Streak', `${summary.currentStreak} days`],
                ['Total XP', `${summary.xp} XP`]
              ].map(([label, val]) => (
                <div key={label} className="py-2.5 flex items-center justify-between">
                  <span className="text-xs text-[var(--text-secondary)]">{label}</span>
                  <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">{val}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Recommended Next Topic */}
          {data.recommendedLesson && (
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#6488FF]">
                RECOMMENDED NEXT TOPIC
              </span>
              <h3 className="font-display font-bold text-base">{data.recommendedLesson.title}</h3>
              <div className="flex items-center gap-2">
                <LangBadge language={data.recommendedLesson.language} />
                <DifficultyBadge difficulty={data.recommendedLesson.difficulty} />
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  +{data.recommendedLesson.xpReward} XP
                </span>
              </div>
              <Link to={`/lessons/${data.recommendedLesson.slug}`} className="block pt-1">
                <Button size="sm" className="w-full">
                  Open Lesson <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </section>
          )}

          {/* Recently Viewed & Bookmarks */}
          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
            <h2 className="font-display text-sm font-bold flex items-center gap-2">
              <History className="w-4 h-4 text-[var(--text-muted)]" /> Recently Viewed
            </h2>
            {data.recentlyViewed.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">No recently viewed lessons yet.</p>
            ) : (
              <div className="space-y-1.5">
                {data.recentlyViewed.slice(0, 4).map((l) => (
                  <Link
                    key={l.id}
                    to={`/lessons/${l.slug}`}
                    className="flex items-center justify-between py-1.5 text-xs text-[var(--text-primary)] hover:text-[#6488FF] transition-colors"
                  >
                    <span className="truncate pr-2">{l.title}</span>
                    <LangBadge language={l.language} />
                  </Link>
                ))}
              </div>
            )}

            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
              <h3 className="font-display text-sm font-bold flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-[#F0A36B]" /> Bookmarks
              </h3>
              {data.bookmarkedLessons.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)]">Bookmark lessons for fast review.</p>
              ) : (
                <div className="space-y-1.5">
                  {data.bookmarkedLessons.slice(0, 4).map((l) => (
                    <Link
                      key={l.id}
                      to={`/lessons/${l.slug}`}
                      className="flex items-center justify-between py-1.5 text-xs text-[var(--text-primary)] hover:text-[#6488FF] transition-colors"
                    >
                      <span className="truncate pr-2">{l.title}</span>
                      <LangBadge language={l.language} />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Compact Badges Strip */}
          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold">Badges</h2>
              <Link to="/leaderboard" className="text-xs font-mono text-[#6488FF] hover:underline">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {data.badges.slice(0, 4).map((b) => (
                <div
                  key={b.id}
                  className={`p-2.5 rounded-lg border text-xs ${
                    b.unlocked
                      ? 'bg-[var(--bg-secondary)] border-[#70D6B0]/35'
                      : 'opacity-45 border-[var(--border-subtle)]'
                  }`}
                >
                  <p className="font-semibold leading-snug">{b.title}</p>
                  <p className="font-mono text-[10px] text-[var(--text-muted)] mt-0.5">
                    {b.unlocked ? 'Unlocked' : `+${b.xpBonus} XP`}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
