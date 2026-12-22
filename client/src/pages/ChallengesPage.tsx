import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Search,
  Send,
  XCircle
} from 'lucide-react';
import { MonacoRunner } from '../components/code/MonacoRunner';
import { Badge, Button, DifficultyBadge, LangBadge, Spinner } from '../components/ui/Primitives';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../lib/api';
import { EvaluationSummary, Language } from '../types';

const CATEGORIES = [
  'All',
  'Arrays',
  'Strings',
  'Loops',
  'Functions',
  'Recursion',
  'Searching',
  'Sorting',
  'OOP',
  'Linked Lists',
  'Stacks',
  'Queues',
  'Trees',
  'Dynamic Programming'
];

interface ProblemSummary {
  id: number;
  slug: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  xpReward: number;
  solved: boolean;
}

interface ProblemDetail extends ProblemSummary {
  description: string;
  constraints: string[];
  examples: Array<{ input: string; output: string; explanation: string }>;
  starterCode: Record<Language, string>;
  visibleTestCases: Array<{ id: number; inputData: string; expectedOutput: string }>;
  totalTestCount: number;
  submissions: Array<{
    id: number;
    language: string;
    status: string;
    passedTests: number;
    totalTests: number;
    executionTimeMs: number;
    xpAwarded: number;
    createdAt: string;
  }>;
}

export function ChallengesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, refreshUser } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const [problems, setProblems] = useState<ProblemSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');

  const [activeSlug, setActiveSlug] = useState(searchParams.get('slug') || '');
  const [detail, setDetail] = useState<ProblemDetail | null>(null);
  const [leftTab, setLeftTab] = useState<'description' | 'submissions'>('description');
  const [language, setLanguage] = useState<Language>('python');
  const [code, setCode] = useState('');
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationSummary | null>(null);

  useEffect(() => {
    apiRequest<{ problems: ProblemSummary[] }>('/challenges')
      .then((res) => {
        setProblems(res.problems);
        if (!activeSlug && res.problems.length > 0) setActiveSlug(res.problems[0].slug);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!activeSlug) return;
    setEvaluation(null);
    apiRequest<{ problem: ProblemDetail }>(`/challenges/${activeSlug}`).then((res) => {
      setDetail(res.problem);
      setCode(res.problem.starterCode[language] || '');
    });
  }, [activeSlug]);

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    if (detail) {
      setCode(detail.starterCode[nextLang] || '');
      setEvaluation(null);
    }
  };

  const handleRunSample = async () => {
    if (!detail) return;
    setRunning(true);
    try {
      const res = await apiRequest<{ evaluation: EvaluationSummary }>(`/challenges/${detail.id}/run`, {
        method: 'POST',
        body: JSON.stringify({ language, code })
      });
      setEvaluation(res.evaluation);
    } catch (err) {
      notify({ title: 'Run error', message: err instanceof Error ? err.message : '', variant: 'error' });
    } finally {
      setRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!detail) return;
    if (!user) {
      notify({ title: 'Sign in to submit and track submissions', variant: 'info' });
      navigate('/login');
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiRequest<{ evaluation: EvaluationSummary; rewards: any; submission: any }>(
        `/challenges/${detail.id}/submit`,
        {
          method: 'POST',
          body: JSON.stringify({ language, code })
        }
      );
      setEvaluation(res.evaluation);
      setDetail((prev) =>
        prev
          ? {
              ...prev,
              solved: prev.solved || res.evaluation.overallStatus === 'Accepted',
              submissions: [res.submission, ...prev.submissions]
            }
          : prev
      );
      if (res.evaluation.overallStatus === 'Accepted') {
        setProblems((prev) => prev.map((p) => (p.id === detail.id ? { ...p, solved: true } : p)));
        if (res.rewards) {
          await refreshUser();
          notify({ title: `Accepted · +${res.rewards.xpEarned} XP`, variant: 'xp' });
        } else {
          notify({ title: 'Accepted · All test cases passed', variant: 'success' });
        }
      } else {
        notify({
          title: res.evaluation.overallStatus,
          message: `${res.evaluation.passedTests}/${res.evaluation.totalTests} tests passed`,
          variant: 'error'
        });
      }
    } catch (err) {
      notify({ title: 'Submission error', message: err instanceof Error ? err.message : '', variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner label="Loading Coding Challenges..." />;

  const filtered = problems.filter((p) => {
    if (diffFilter !== 'All' && p.difficulty !== diffFilter) return false;
    if (catFilter !== 'All' && p.category !== catFilter) return false;
    if (search.trim() && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col">
      {/* Top Filter & Arena Header */}
      <div className="px-4 lg:px-6 py-3 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-lg font-bold">Coding Practice</h1>
          <p className="text-xs font-mono text-[var(--text-muted)]">
            {problems.filter((p) => p.solved).length} / {problems.length} challenges accepted
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search challenges..."
              className="pl-8 pr-3 py-1.5 rounded-lg cm-surface text-xs w-44"
            />
          </div>
          <select value={diffFilter} onChange={(e) => setDiffFilter(e.target.value)} className="px-2.5 py-1.5 rounded-lg cm-surface text-xs">
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-2.5 py-1.5 rounded-lg cm-surface text-xs">
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Horizontal Problem Selector Strip */}
      <div className="px-4 py-2.5 bg-[var(--bg-canvas)] border-b border-[var(--border-subtle)] flex gap-1.5 overflow-x-auto">
        {filtered.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setActiveSlug(p.slug);
              setSearchParams({ slug: p.slug });
            }}
            className={`shrink-0 px-3 py-1.5 rounded-lg border text-xs flex items-center gap-2 transition-colors cursor-pointer ${
              activeSlug === p.slug
                ? 'bg-[var(--bg-surface)] border-[#6488FF] text-[var(--text-primary)] font-medium'
                : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
            }`}
          >
            {p.solved && <CheckCircle2 className="w-3.5 h-3.5 text-[#70D6B0]" />}
            <span>{p.title}</span>
            <DifficultyBadge difficulty={p.difficulty} />
          </button>
        ))}
      </div>

      {/* Split Problem Statement vs IDE Workspace */}
      {detail && (
        <div className="flex-1 grid lg:grid-cols-12 min-h-0">
          {/* Left Panel */}
          <div className="lg:col-span-5 min-w-0 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] p-5 sm:p-6 space-y-5 overflow-y-auto">
            <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-2.5">
              <button
                type="button"
                onClick={() => setLeftTab('description')}
                className={`px-3 py-1 rounded-md text-xs font-mono cursor-pointer ${
                  leftTab === 'description'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                Description
              </button>
              <button
                type="button"
                onClick={() => setLeftTab('submissions')}
                className={`px-3 py-1 rounded-md text-xs font-mono cursor-pointer ${
                  leftTab === 'submissions'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                Submissions ({detail.submissions.length})
              </button>
            </div>

            {leftTab === 'description' ? (
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <DifficultyBadge difficulty={detail.difficulty} />
                    <Badge tone="blue">{detail.category}</Badge>
                    <span className="font-mono text-xs text-[var(--text-muted)]">+{detail.xpReward} XP</span>
                  </div>
                  <h2 className="font-display text-xl font-bold">{detail.title}</h2>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{detail.description}</p>

                <div className="space-y-2.5">
                  <h3 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">Examples</h3>
                  {detail.examples.map((ex, i) => (
                    <div key={i} className="p-3.5 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)] font-mono text-xs space-y-1.5">
                      <div><strong className="text-[var(--text-muted)]">Input:</strong> <pre className="inline whitespace-pre-wrap text-[var(--text-primary)]">{ex.input}</pre></div>
                      <div><strong className="text-[#70D6B0]">Output:</strong> <pre className="inline whitespace-pre-wrap text-[#70D6B0]">{ex.output}</pre></div>
                      {ex.explanation && <p className="text-[var(--text-secondary)] font-sans pt-1">{ex.explanation}</p>}
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">Constraints</h3>
                  <ul className="space-y-1 text-xs font-mono text-[var(--text-secondary)]">
                    {detail.constraints.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {detail.submissions.length === 0 ? (
                  <p className="text-xs text-[var(--text-muted)] py-8 text-center">No submissions yet.</p>
                ) : (
                  detail.submissions.map((sub) => (
                    <div key={sub.id} className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between text-xs">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge tone={sub.status === 'Accepted' ? 'emerald' : 'rose'}>{sub.status}</Badge>
                          <LangBadge language={sub.language} />
                        </div>
                        <p className="font-mono text-[11px] text-[var(--text-muted)]">
                          {sub.passedTests}/{sub.totalTests} tests · {sub.executionTimeMs}ms
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {new Date(sub.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Right Panel: Monaco IDE + Evaluation */}
          <div className="lg:col-span-7 min-w-0 flex flex-col bg-[var(--bg-secondary)]">
            <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {(['python', 'java', 'c'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleLanguageChange(lang)}
                    className={`px-3 py-1 rounded-md font-mono text-xs uppercase transition-colors cursor-pointer ${
                      language === lang
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Button size="sm" variant="ghost" onClick={() => setCode(detail.starterCode[language] || '')}>
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </Button>
                <Button size="sm" variant="secondary" loading={running} onClick={handleRunSample}>
                  <Play className="w-3.5 h-3.5" /> Run Sample
                </Button>
                <Button size="sm" variant="cyan" loading={submitting} onClick={handleSubmit}>
                  <Send className="w-3.5 h-3.5" /> Submit ({detail.totalTestCount})
                </Button>
              </div>
            </div>

            <div className="p-3 sm:p-4">
              <MonacoRunner language={language} value={code} onChange={setCode} height="360px" />
            </div>

            {evaluation && (
              <div className="px-4 pb-5 space-y-3 overflow-y-auto">
                <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-semibold text-sm">
                      Results: {evaluation.passedTests} / {evaluation.totalTests} Test Cases Passed
                    </h3>
                    <Badge
                      tone={
                        evaluation.overallStatus === 'Accepted'
                          ? 'emerald'
                          : evaluation.overallStatus === 'Compilation Error'
                            ? 'amber'
                            : 'rose'
                      }
                    >
                      {evaluation.overallStatus}
                    </Badge>
                  </div>

                  {evaluation.compileOutput && (
                    <pre className="p-3 rounded-lg bg-[#F0A36B]/10 border border-[#F0A36B]/30 text-[#F0A36B] font-mono text-xs whitespace-pre-wrap">
                      {evaluation.compileOutput}
                    </pre>
                  )}
                  {evaluation.stderr && (
                    <pre className="p-3 rounded-lg bg-[#F87171]/10 border border-[#F87171]/30 text-[#F87171] font-mono text-xs whitespace-pre-wrap">
                      {evaluation.stderr}
                    </pre>
                  )}

                  <div className="grid sm:grid-cols-2 gap-2">
                    {evaluation.results.map((tc, idx) => (
                      <div
                        key={tc.testCaseId}
                        className={`p-3 rounded-lg border text-xs ${
                          tc.passed
                            ? 'bg-[#70D6B0]/10 border-[#70D6B0]/30'
                            : 'bg-[#F87171]/10 border-[#F87171]/30'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono font-semibold">
                          <span className="flex items-center gap-1.5">
                            {tc.passed ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#70D6B0]" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5 text-[#F87171]" />
                            )}
                            Case #{idx + 1} {tc.isHidden ? '(Hidden)' : ''}
                          </span>
                          <span className={tc.passed ? 'text-[#70D6B0]' : 'text-[#F87171]'}>{tc.status}</span>
                        </div>
                        {!tc.passed && !tc.isHidden && (
                          <div className="mt-1.5 font-mono text-[11px] space-y-0.5 text-[var(--text-secondary)]">
                            <div>Expected: {tc.expectedOutput}</div>
                            <div>Actual: {tc.actualOutput || tc.error}</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
