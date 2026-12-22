import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  XCircle
} from 'lucide-react';
import { MonacoRunner } from '../components/code/MonacoRunner';
import { Badge, Button, DifficultyBadge, LangBadge, ProgressBar, Spinner } from '../components/ui/Primitives';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../lib/api';
import { EvaluationSummary, ExecutionResult, Language } from '../types';

interface DebugListItem {
  id: number;
  slug: string;
  title: string;
  language: Language;
  difficulty: string;
  bugCategory: string;
  description: string;
  xpReward: number;
  solved: boolean;
}

interface DebugDetail extends DebugListItem {
  buggyCode: string;
  expectedOutput: string;
  hints: string[];
  solutionUnlocked: boolean;
  bugExplanation: string | null;
  correctedCode: string | null;
  visibleTestCases: Array<{ id: number; inputData: string; expectedOutput: string; explanation: string }>;
  totalTestCount: number;
}

export function DebuggingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, refreshUser } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const [items, setItems] = useState<DebugListItem[]>([]);
  const [langFilter, setLangFilter] = useState('all');
  const [diffFilter, setDiffFilter] = useState('all');
  const [catFilter, setCatFilter] = useState('all');
  const [loadingList, setLoadingList] = useState(true);

  const [activeSlug, setActiveSlug] = useState<string>(searchParams.get('slug') || '');
  const [detail, setDetail] = useState<DebugDetail | null>(null);
  const [code, setCode] = useState('');
  const [hintsShown, setHintsShown] = useState(0);
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [runResult, setRunResult] = useState<(ExecutionResult & { sampleInput?: string; sampleExpected?: string }) | null>(null);
  const [evalResult, setEvalResult] = useState<EvaluationSummary | null>(null);
  const [revealedExplanation, setRevealedExplanation] = useState<string | null>(null);
  const [revealedCode, setRevealedCode] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<{ questions: DebugListItem[] }>('/debugging')
      .then((res) => {
        setItems(res.questions);
        if (!activeSlug && res.questions.length > 0) {
          setActiveSlug(res.questions[0].slug);
        }
      })
      .finally(() => setLoadingList(false));
  }, []);

  useEffect(() => {
    if (!activeSlug) return;
    setRunResult(null);
    setEvalResult(null);
    setHintsShown(0);
    setRevealedExplanation(null);
    setRevealedCode(null);

    apiRequest<{ question: DebugDetail }>(`/debugging/${activeSlug}`).then((res) => {
      setDetail(res.question);
      setCode(res.question.buggyCode);
      if (res.question.solutionUnlocked) {
        setRevealedExplanation(res.question.bugExplanation);
        setRevealedCode(res.question.correctedCode);
      }
    });
  }, [activeSlug]);

  const categories = Array.from(new Set(items.map((i) => i.bugCategory)));
  const filtered = items.filter((item) => {
    if (langFilter !== 'all' && item.language !== langFilter) return false;
    if (diffFilter !== 'all' && item.difficulty !== diffFilter) return false;
    if (catFilter !== 'all' && item.bugCategory !== catFilter) return false;
    return true;
  });

  const currentIdx = filtered.findIndex((f) => f.slug === activeSlug);
  const solvedCount = items.filter((i) => i.solved).length;

  const selectChallenge = (slug: string) => {
    setActiveSlug(slug);
    setSearchParams({ slug });
  };

  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((f) => f.slug === activeSlug)) {
      selectChallenge(filtered[0].slug);
    }
  }, [langFilter, diffFilter, catFilter, items.length]);

  const handleRun = async () => {
    if (!detail) return;
    setRunning(true);
    setEvalResult(null);
    try {
      const res = await apiRequest<any>(`/debugging/${detail.id}/run`, {
        method: 'POST',
        body: JSON.stringify({ code })
      });
      setRunResult(res);
    } catch (err) {
      notify({ title: 'Run failed', message: err instanceof Error ? err.message : '', variant: 'error' });
    } finally {
      setRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!detail) return;
    if (!user) {
      notify({ title: 'Sign in to submit and verify all test cases', variant: 'info' });
      navigate('/login');
      return;
    }
    setSubmitting(true);
    setRunResult(null);
    try {
      const res = await apiRequest<{
        evaluation: EvaluationSummary;
        rewards: any;
        solutionUnlocked: boolean;
        bugExplanation?: string;
        correctedCode?: string;
      }>(`/debugging/${detail.id}/submit`, {
        method: 'POST',
        body: JSON.stringify({ code })
      });
      setEvalResult(res.evaluation);
      if (res.solutionUnlocked) {
        setRevealedExplanation(res.bugExplanation || null);
        setRevealedCode(res.correctedCode || null);
        setItems((prev) => prev.map((it) => (it.id === detail.id ? { ...it, solved: true } : it)));
        if (res.rewards) {
          await refreshUser();
          notify({
            title: `Bug Fixed · +${res.rewards.xpEarned} XP`,
            message: 'All test cases passed.',
            variant: 'xp'
          });
        } else {
          notify({ title: 'All test cases passed', variant: 'success' });
        }
      } else {
        notify({
          title: `${res.evaluation.passedTests}/${res.evaluation.totalTests} test cases passed`,
          variant: 'error'
        });
      }
    } catch (err) {
      notify({ title: 'Submission error', message: err instanceof Error ? err.message : '', variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleRevealSolution = async () => {
    if (!detail) return;
    if (!user) {
      notify({ title: 'Sign in to reveal the bug explanation', variant: 'info' });
      return;
    }
    const res = await apiRequest<{ bugExplanation: string; correctedCode: string }>(
      `/debugging/${detail.id}/reveal`,
      { method: 'POST' }
    );
    setRevealedExplanation(res.bugExplanation);
    setRevealedCode(res.correctedCode);
  };

  if (loadingList) return <Spinner label="Loading Debugging Arena..." />;

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col">
      {/* Arena Header Bar + Progress + Challenge Navigation */}
      <div className="px-4 lg:px-6 py-3 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="font-display text-lg font-bold">Debugging Arena</h1>
            <div className="flex items-center gap-2.5 text-xs font-mono text-[var(--text-muted)]">
              <span>{solvedCount} / {items.length} solved</span>
              <div className="w-24">
                <ProgressBar value={solvedCount} max={items.length} colorClass="bg-[#70D6B0]" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters & Prev/Next Challenge Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <select value={langFilter} onChange={(e) => setLangFilter(e.target.value)} className="px-2.5 py-1.5 rounded-lg cm-surface text-xs">
            <option value="all">All Languages</option>
            <option value="java">Java</option>
            <option value="python">Python</option>
            <option value="c">C</option>
          </select>
          <select value={diffFilter} onChange={(e) => setDiffFilter(e.target.value)} className="px-2.5 py-1.5 rounded-lg cm-surface text-xs">
            <option value="all">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-2.5 py-1.5 rounded-lg cm-surface text-xs max-w-[160px]">
            <option value="all">All Bug Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <div className="flex items-center gap-1 ml-1">
            <button
              type="button"
              disabled={currentIdx <= 0}
              onClick={() => currentIdx > 0 && selectChallenge(filtered[currentIdx - 1].slug)}
              className="p-1.5 rounded-lg cm-surface hover:border-[var(--border-strong)] disabled:opacity-40 cursor-pointer"
              title="Previous challenge"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={currentIdx < 0 || currentIdx >= filtered.length - 1}
              onClick={() => currentIdx >= 0 && currentIdx < filtered.length - 1 && selectChallenge(filtered[currentIdx + 1].slug)}
              className="p-1.5 rounded-lg cm-surface hover:border-[var(--border-strong)] disabled:opacity-40 cursor-pointer"
              title="Next challenge"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Arena */}
      <div className="flex-1 grid lg:grid-cols-12 min-h-0">
        {/* Left: Challenge Directory + Active Spec */}
        <div className="lg:col-span-5 min-w-0 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] flex flex-col bg-[var(--bg-canvas)]">
          {/* Compact Challenge Selector Strip */}
          <div className="p-3 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] flex gap-1.5 overflow-x-auto">
            {filtered.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => selectChallenge(q.slug)}
                className={`shrink-0 px-3 py-1.5 rounded-lg border text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeSlug === q.slug
                    ? 'bg-[var(--bg-surface)] border-[#6488FF] text-[var(--text-primary)] font-medium'
                    : 'bg-[var(--bg-canvas)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {q.solved && <CheckCircle2 className="w-3 h-3 text-[#70D6B0]" />}
                <span>{q.title}</span>
              </button>
            ))}
          </div>

          {detail && (
            <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <LangBadge language={detail.language} />
                    <DifficultyBadge difficulty={detail.difficulty} />
                    <Badge tone="amber">{detail.bugCategory}</Badge>
                    <span className="font-mono text-xs text-[var(--text-muted)]">+{detail.xpReward} XP</span>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      navigate('/tutor', {
                        state: {
                          language: detail.language,
                          code,
                          errorOutput:
                            evalResult?.compileOutput ||
                            evalResult?.stderr ||
                            runResult?.compileOutput ||
                            runResult?.stderr ||
                            '',
                          prompt: `Give me progressive hints (not the answer) to fix "${detail.title}".`
                        }
                      })
                    }
                  >
                    <Bot className="w-3.5 h-3.5 text-[#A78BFA]" /> Hint from AI
                  </Button>
                </div>

                <h2 className="font-display text-xl font-bold">{detail.title}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{detail.description}</p>
              </div>

              {/* Sample Input / Expected Output */}
              {detail.visibleTestCases.length > 0 && (
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="min-w-0 p-3 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)] text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block mb-1">
                      Sample Input
                    </span>
                    <pre className="font-mono text-[var(--text-primary)] whitespace-pre-wrap break-words">
                      {detail.visibleTestCases[0].inputData || '(no stdin)'}
                    </pre>
                  </div>
                  <div className="min-w-0 p-3 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)] text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block mb-1">
                      Expected Output
                    </span>
                    <pre className="font-mono text-[var(--accent-mint)] whitespace-pre-wrap break-words">
                      {detail.visibleTestCases[0].expectedOutput}
                    </pre>
                  </div>
                </div>
              )}

              {/* Original Buggy Reference Toggle */}
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[var(--text-muted)] uppercase tracking-wider">Original Buggy Code</span>
                  <button
                    type="button"
                    onClick={() => setCode(detail.buggyCode)}
                    className="inline-flex items-center gap-1 text-xs text-[#6488FF] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> Restore to editor
                  </button>
                </div>
                <pre className="font-mono text-xs text-[var(--text-secondary)] overflow-x-auto max-h-36">
                  {detail.buggyCode}
                </pre>
              </div>

              {/* Progressive Hints */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={hintsShown >= detail.hints.length}
                    onClick={() => setHintsShown((h) => Math.min(detail.hints.length, h + 1))}
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[#F0A36B]" />
                    Hint ({hintsShown}/{detail.hints.length})
                  </Button>
                  {!revealedExplanation && (
                    <Button size="sm" variant="ghost" onClick={handleRevealSolution}>
                      <Eye className="w-3.5 h-3.5" /> Reveal Explanation
                    </Button>
                  )}
                </div>

                {hintsShown > 0 && (
                  <div className="space-y-2 pt-1">
                    {detail.hints.slice(0, hintsShown).map((hint, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-[var(--bg-surface)] border-l-2 border-[#F0A36B] border-y border-r border-y-[var(--border-subtle)] border-r-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                        <strong className="text-[#F0A36B]">Hint {idx + 1}:</strong> {hint}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Root Cause & Solution (Locked until solved or revealed) */}
              {revealedExplanation ? (
                <div className="p-4 rounded-xl bg-[#70D6B0]/10 border border-[#70D6B0]/30 space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#70D6B0] font-semibold flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" /> Root Cause &amp; Solution
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-primary)]">{revealedExplanation}</p>
                  {revealedCode && (
                    <pre className="p-3 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)] overflow-x-auto">
                      {revealedCode}
                    </pre>
                  )}
                </div>
              ) : (
                <div className="p-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#A78BFA] shrink-0" />
                  Solution remains locked until all test cases pass (or reveal is requested).
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Code Editor + Test Case Verification */}
        {detail && (
          <div className="lg:col-span-7 min-w-0 flex flex-col bg-[var(--bg-secondary)]">
            <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--text-muted)]">
                Fix &amp; verify · {detail.totalTestCount} test cases
              </span>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="secondary" loading={running} onClick={handleRun}>
                  <Play className="w-3.5 h-3.5" /> Run Sample
                </Button>
                <Button size="sm" variant="cyan" loading={submitting} onClick={handleSubmit}>
                  <Send className="w-3.5 h-3.5" /> Submit Fix
                </Button>
              </div>
            </div>

            <div className="p-3 sm:p-4">
              <MonacoRunner language={detail.language} value={code} onChange={setCode} height="340px" />
            </div>

            {/* Test Cases & Status Output */}
            <div className="flex-1 px-4 pb-5 space-y-3 overflow-y-auto">
              {runResult && (
                <div className="p-3.5 rounded-xl bg-[var(--bg-code)] border border-[var(--border-subtle)] space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-muted)]">Sample Run</span>
                    <span
                      className={
                        runResult.status === 'Accepted'
                          ? 'text-[#70D6B0]'
                          : runResult.status === 'Compilation Error'
                            ? 'text-[#F0A36B]'
                            : 'text-[#F87171]'
                      }
                    >
                      {runResult.status} · {runResult.executionTimeMs}ms
                    </span>
                  </div>
                  {runResult.compileOutput && (
                    <pre className="text-[#F0A36B] whitespace-pre-wrap flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{runResult.compileOutput}</span>
                    </pre>
                  )}
                  {runResult.stderr && (
                    <pre className="text-[#F87171] whitespace-pre-wrap">{runResult.stderr}</pre>
                  )}
                  <pre className="text-[var(--text-primary)] whitespace-pre-wrap">
                    Output: {runResult.stdout || '(empty)'}
                  </pre>
                </div>
              )}

              {evalResult && (
                <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-semibold text-sm">
                      Submission Status: {evalResult.passedTests}/{evalResult.totalTests} Passed
                    </h3>
                    <Badge
                      tone={
                        evalResult.overallStatus === 'Accepted'
                          ? 'emerald'
                          : evalResult.overallStatus === 'Compilation Error'
                            ? 'amber'
                            : 'rose'
                      }
                    >
                      {evalResult.overallStatus}
                    </Badge>
                  </div>

                  {evalResult.compileOutput && (
                    <pre className="p-3 rounded-lg bg-[#F0A36B]/10 border border-[#F0A36B]/30 text-[#F0A36B] font-mono text-xs whitespace-pre-wrap">
                      {evalResult.compileOutput}
                    </pre>
                  )}

                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {evalResult.results.map((tc, i) => (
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
                            Case #{i + 1} {tc.isHidden ? '(Hidden)' : ''}
                          </span>
                          <span className={tc.passed ? 'text-[#70D6B0]' : 'text-[#F87171]'}>{tc.status}</span>
                        </div>
                        {!tc.passed && !tc.isHidden && (
                          <div className="mt-2 font-mono text-[11px] space-y-0.5 text-[var(--text-secondary)]">
                            <div>Expected: {tc.expectedOutput}</div>
                            <div>Actual: {tc.actualOutput || tc.error}</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
