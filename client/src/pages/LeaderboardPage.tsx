import { useEffect, useState } from 'react';
import { Award, Flame, Target, Trophy } from 'lucide-react';
import { CertificateModal } from '../components/certificates/CertificateModal';
import { Badge, Button, Card, LangBadge, ProgressBar, Spinner } from '../components/ui/Primitives';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../lib/api';

export function LeaderboardPage() {
  const { user, refreshUser } = useAuth();
  const { notify } = useToast();

  const [leaders, setLeaders] = useState<any[]>([]);
  const [weekly, setWeekly] = useState<any[]>([]);
  const [certs, setCerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCert, setActiveCert] = useState<any | null>(null);

  const loadData = async () => {
    const lb = await apiRequest<{ leaderboard: any[] }>('/gamification/leaderboard');
    setLeaders(lb.leaderboard);
    if (user) {
      const ov = await apiRequest<{ weeklyChallenges: any[]; certificates: any[] }>('/gamification/overview');
      setWeekly(ov.weeklyChallenges);
      setCerts(ov.certificates);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [user?.id]);

  const handleClaim = async (weeklyChallengeId: number) => {
    try {
      const res = await apiRequest<{ xpBonus: number }>('/gamification/weekly/claim', {
        method: 'POST',
        body: JSON.stringify({ weeklyChallengeId })
      });
      await refreshUser();
      await loadData();
      notify({ title: `Weekly Bonus Claimed · +${res.xpBonus} XP`, variant: 'xp' });
    } catch (err) {
      notify({ title: 'Claim failed', message: err instanceof Error ? err.message : '', variant: 'error' });
    }
  };

  if (loading) return <Spinner label="Loading rankings..." />;

  return (
    <div className="p-4 sm:p-6 lg:p-10 max-w-6xl mx-auto space-y-8">
      <header className="pb-5 border-b border-[var(--border-subtle)] space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#70D6B0]">
          MASTERY &amp; RECOGNITION
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <Trophy className="w-6 h-6 text-[#F0A36B]" /> Leaderboard, Weekly Goals &amp; Certificates
        </h1>
      </header>

      {user && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="space-y-4">
            <h2 className="font-display font-bold text-base flex items-center gap-2">
              <Target className="w-4 h-4 text-[#6488FF]" /> Weekly Challenges
            </h2>
            <div className="space-y-3">
              {weekly.map((w) => (
                <div key={w.id} className="p-3.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{w.title}</span>
                    <Badge tone="purple">+{w.xpBonus} XP</Badge>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{w.description}</p>
                  <ProgressBar value={w.progressCount} max={w.targetCount} colorClass="bg-[#6488FF]" />
                  <div className="flex items-center justify-between text-xs pt-1 font-mono">
                    <span className="text-[var(--text-muted)]">{w.progressCount} / {w.targetCount}</span>
                    {w.claimed ? (
                      <Badge tone="emerald">Claimed</Badge>
                    ) : w.completed ? (
                      <Button size="sm" variant="cyan" onClick={() => handleClaim(w.id)}>
                        Claim +{w.xpBonus} XP
                      </Button>
                    ) : (
                      <span className="text-[var(--text-muted)]">In Progress</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-display font-bold text-base flex items-center gap-2">
              <Award className="w-4 h-4 text-[#F0A36B]" /> Completion Certificates
            </h2>
            <div className="space-y-3">
              {certs.map((c) => (
                <div key={c.courseId} className="p-3.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <LangBadge language={c.language} />
                      <span className="text-sm font-semibold">{c.courseTitle}</span>
                    </div>
                    <span className="font-mono text-xs text-[#70D6B0]">{c.progressPercent}%</span>
                  </div>
                  <ProgressBar value={c.completedLessons} max={c.totalLessons} colorClass="bg-[#70D6B0]" />
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {c.completedLessons}/{c.totalLessons} lessons
                    </span>
                    <Button size="sm" variant={c.eligible ? 'cyan' : 'outline'} onClick={() => setActiveCert(c)}>
                      {c.eligible ? 'Download Certificate' : 'Preview'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      <Card className="p-0 overflow-hidden">
        <div className="px-5 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <h2 className="font-display font-bold text-base">Global Learner Rankings</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] font-mono text-[11px] text-[var(--text-muted)] uppercase">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Learner</th>
                <th className="py-3 px-4">Level</th>
                <th className="py-3 px-4">Track</th>
                <th className="py-3 px-4">Lessons</th>
                <th className="py-3 px-4">Streak</th>
                <th className="py-3 px-4 text-right">Total XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {leaders.map((row) => (
                <tr key={row.id} className={row.isCurrentUser ? 'bg-[#6488FF]/10' : 'hover:bg-[var(--bg-secondary)]/50'}>
                  <td className="py-3 px-4 font-mono font-semibold text-xs">#{row.rank}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-mono font-semibold text-white"
                        style={{ backgroundColor: row.avatarColor }}
                      >
                        {row.name.slice(0, 2).toUpperCase()}
                      </span>
                      <span className="font-medium text-sm">
                        {row.name} {row.isCurrentUser && <Badge tone="blue" className="ml-1">You</Badge>}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-[var(--text-secondary)]">
                    Lv.{row.level} · {row.levelTitle}
                  </td>
                  <td className="py-3 px-4"><LangBadge language={row.preferredLanguage} /></td>
                  <td className="py-3 px-4 font-mono text-xs">{row.lessonsDone}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[#F0A36B]">
                    <span className="inline-flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" /> {row.streak}d
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold text-[#A78BFA]">
                    {row.xp} XP
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {activeCert && (
        <CertificateModal
          open={Boolean(activeCert)}
          onClose={() => setActiveCert(null)}
          recipientName={activeCert.recipientName}
          courseTitle={activeCert.courseTitle}
          language={activeCert.language}
          completedLessons={activeCert.completedLessons}
          totalLessons={activeCert.totalLessons}
          eligible={activeCert.eligible}
        />
      )}
    </div>
  );
}
