import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Eye,
  Lightbulb,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  RotateCcw,
  Terminal
} from 'lucide-react';
import { MonacoRunner } from '../components/code/MonacoRunner';
import { SmartCodeViewer } from '../components/code/SmartCodeViewer';
import { Badge, Button, DifficultyBadge, LangBadge, Spinner } from '../components/ui/Primitives';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../lib/api';
import { ExecutionResult, KeywordExplanation, LessonDetail } from '../types';

interface CourseModuleNav {
  title: string;
  modules: Array<{
    id: number;
    title: string;
    difficulty: string;
    lessons: Array<{
      id: number;
      slug: string;
      title: string;
      completed: boolean;
    }>;
  }>;
}

const TOC_SECTIONS = [
  { id: 'overview', label: 'Overview & Analogy' },
  { id: 'concepts', label: 'Concepts & Syntax' },
  { id: 'example', label: 'Code Example' },
  { id: 'walkthrough', label: 'Line Walkthrough' },
  { id: 'mistakes', label: 'Common Mistakes' },
  { id: 'exercise', label: 'Practical Exercise' },
  { id: 'debugging', label: 'Debugging Lab' },
  { id: 'quiz', label: 'Quick Quiz' },
  { id: 'revision', label: 'Revision Notes' }
];

export function LessonPage() {
  const { slug } = useParams();
  const { user, refreshUser } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState<LessonDetail | null>(null);
  const [courseNav, setCourseNav] = useState<CourseModuleNav | null>(null);
  const [expandedModules, setExpandedModules] = useState<Record<number, boolean>>({});
  const [leftNavOpen, setLeftNavOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [highlightedLine, setHighlightedLine] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(12);
  const [inspectedKeyword, setInspectedKeyword] = useState<KeywordExplanation | null>(null);

  // Practical Exercise State
  const [practiceCode, setPracticeCode] = useState('');
  const [practiceRunning, setPracticeRunning] = useState(false);
  const [practiceOutput, setPracticeOutput] = useState<ExecutionResult | null>(null);
  const [showPracticeHint, setShowPracticeHint] = useState(false);

  // Debugging Exercise State
  const [debugCode, setDebugCode] = useState('');
  const [debugRunning, setDebugRunning] = useState(false);
  const [debugOutput, setDebugOutput] = useState<ExecutionResult | null>(null);
  const [showDebugHint, setShowDebugHint] = useState(false);
  const [revealDebugSolution, setRevealDebugSolution] = useState(false);

  // Lesson Mini Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizChecked, setQuizChecked] = useState(false);

  useEffect(() => {
    setLoading(true);
    setMobileNavOpen(false);
    setHighlightedLine(null);
    setPracticeOutput(null);
    setShowPracticeHint(false);
    setDebugOutput(null);
    setShowDebugHint(false);
    setRevealDebugSolution(false);
    setQuizAnswers({});
    setQuizChecked(false);
    setInspectedKeyword(null);

    apiRequest<{ lesson: LessonDetail }>(`/lessons/${slug}`)
      .then((res) => {
        setLesson(res.lesson);
        setPracticeCode(res.lesson.practicalExercise?.starterCode || '');
        setDebugCode(res.lesson.debuggingExercise?.buggyCode || '');
        if (res.lesson.keywords?.[0]) {
          setInspectedKeyword(res.lesson.keywords[0]);
        }
        return apiRequest<{ course: CourseModuleNav }>(`/courses/${res.lesson.courseSlug}`).then((cRes) => {
          setCourseNav(cRes.course);
          const initialExpand: Record<number, boolean> = {};
          cRes.course.modules.forEach((m) => {
            if (m.lessons.some((l) => l.slug === slug)) {
              initialExpand[m.id] = true;
            }
          });
          setExpandedModules(initialExpand);
        });
      })
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setScrollProgress(100);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(8, Math.round((window.scrollY / total) * 100))));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (loading) return <Spinner label="Loading study environment..." />;
  if (!lesson) return <div className="p-8 text-center text-[var(--text-muted)]">Lesson not found.</div>;

  const primaryExample = lesson.codeExamples[0];

  const handleBookmark = async () => {
    if (!user) {
      notify({ title: 'Sign in to bookmark lessons', variant: 'info' });
      return;
    }
    const res = await apiRequest<{ bookmarked: boolean }>(`/lessons/${lesson.id}/bookmark`, { method: 'POST' });
    setLesson((prev) => (prev ? { ...prev, progress: { ...prev.progress, bookmarked: res.bookmarked } } : prev));
    notify({ title: res.bookmarked ? 'Bookmarked lesson' : 'Removed bookmark', variant: 'info' });
  };

  const handleComplete = async (part: 'lesson' | 'practical' | 'debugging') => {
    if (!user) {
      notify({ title: 'Sign in to save progress & earn XP', variant: 'info' });
      return;
    }
    const res = await apiRequest<any>(`/lessons/${lesson.id}/complete`, {
      method: 'POST',
      body: JSON.stringify({ part })
    });
    setLesson((prev) =>
      prev
        ? {
            ...prev,
            progress: {
              ...prev.progress,
              completed: res.completed,
              practicalCompleted: res.practicalCompleted,
              debuggingCompleted: res.debuggingCompleted
            }
          }
        : prev
    );
    if (part === 'lesson' && courseNav) {
      setCourseNav({
        ...courseNav,
        modules: courseNav.modules.map((m) => ({
          ...m,
          lessons: m.lessons.map((l) => (l.id === lesson.id ? { ...l, completed: true } : l))
        }))
      });
    }
    if (res.rewards) {
      await refreshUser();
      notify({
        title: `+${res.rewards.xpEarned} XP Earned`,
        message: res.rewards.unlockedBadges?.length
          ? `Badge Unlocked: ${res.rewards.unlockedBadges[0].title}`
          : 'Progress saved.',
        variant: 'xp'
      });
    } else if (part === 'lesson') {
      notify({ title: 'Lesson already marked completed', variant: 'info' });
    }
  };

  const runPractice = async () => {
    setPracticeRunning(true);
    try {
      const res = await apiRequest<ExecutionResult>('/execute', {
        method: 'POST',
        body: JSON.stringify({ language: lesson.language, code: practiceCode, stdin: '' })
      });
      setPracticeOutput(res);
      const passed =
        res.status === 'Accepted' &&
        res.stdout.trim() === (lesson.practicalExercise.expectedOutput || '').trim();
      if (passed) {
        await handleComplete('practical');
        notify({ title: 'Practical exercise passed!', variant: 'success' });
      }
    } catch (err) {
      notify({ title: 'Execution error', message: err instanceof Error ? err.message : '', variant: 'error' });
    } finally {
      setPracticeRunning(false);
    }
  };

  const runDebug = async () => {
    setDebugRunning(true);
    try {
      const res = await apiRequest<ExecutionResult>('/execute', {
        method: 'POST',
        body: JSON.stringify({ language: lesson.language, code: debugCode, stdin: '' })
      });
      setDebugOutput(res);
      const passed =
        res.status === 'Accepted' &&
        res.stdout.trim() === (lesson.debuggingExercise.expectedOutput || '').trim();
      if (passed) {
        setRevealDebugSolution(true);
        await handleComplete('debugging');
        notify({ title: 'Bug fixed! Root cause unlocked.', variant: 'success' });
      }
    } catch (err) {
      notify({ title: 'Execution error', message: err instanceof Error ? err.message : '', variant: 'error' });
    } finally {
      setDebugRunning(false);
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSyllabusContent = (closeDrawer?: () => void) =>
    courseNav && (
      <>
        <div className="px-2">
          <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)]">Syllabus</p>
          <h2 className="font-display font-bold text-sm mt-0.5 text-[var(--text-primary)]">{courseNav.title}</h2>
        </div>

        <div className="space-y-2">
          {courseNav.modules.map((mod) => {
            const isOpen = Boolean(expandedModules[mod.id]);
            const doneCount = mod.lessons.filter((l) => l.completed).length;
            return (
              <div key={mod.id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedModules((prev) => ({ ...prev, [mod.id]: !isOpen }))}
                  className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[var(--bg-secondary)]/50 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-[var(--text-muted)] block">
                      {mod.difficulty} · {doneCount}/{mod.lessons.length}
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-primary)] block truncate">
                      {mod.title}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="border-t border-[var(--border-subtle)] py-1">
                    {mod.lessons.map((item) => {
                      const isCurrent = item.slug === lesson.slug;
                      return (
                        <Link
                          key={item.id}
                          to={`/lessons/${item.slug}`}
                          onClick={closeDrawer}
                          className={`flex items-center gap-2 px-3 py-1.5 text-xs transition-colors ${
                            isCurrent
                              ? 'border-l-2 border-[#6488FF] bg-[#6488FF]/10 text-[var(--text-primary)] font-semibold'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]/50'
                          }`}
                        >
                          {item.completed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#70D6B0] shrink-0" />
                          ) : (
                            <Circle className="w-3.5 h-3.5 text-[var(--border-strong)] shrink-0" />
                          )}
                          <span className="truncate">{item.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </>
    );

  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)]">
      {/* Top Sticky Lesson Reading Progress & Controls */}
      <div className="sticky top-14 z-30 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
        <div className="h-0.5 bg-[var(--border-subtle)] w-full">
          <div
            className="h-full bg-[#6488FF] transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
        <div className="px-4 lg:px-6 h-12 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              className="md:hidden inline-flex p-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
              title="Toggle syllabus drawer"
              aria-label="Toggle syllabus drawer"
            >
              {mobileNavOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setLeftNavOpen((o) => !o)}
              className="hidden md:inline-flex p-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
              title="Toggle module sidebar"
              aria-label="Toggle module sidebar"
            >
              {leftNavOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
            <Link
              to={`/courses/${lesson.courseSlug}`}
              className="text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] truncate"
            >
              {lesson.courseTitle}
            </Link>
            <span className="text-[var(--text-muted)] hidden sm:inline">/</span>
            <span className="text-xs font-medium text-[var(--text-primary)] truncate hidden sm:inline">
              {lesson.title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="sm"
              variant="ghost"
              onClick={() =>
                navigate('/tutor', {
                  state: {
                    language: lesson.language,
                    code: primaryExample?.code || '',
                    prompt: `Explain the ${lesson.title} lesson concepts and code step by step.`
                  }
                })
              }
            >
              <Bot className="w-3.5 h-3.5 text-[#A78BFA]" />
              <span className="hidden sm:inline">AI Tutor</span>
            </Button>
            <Button size="sm" variant="outline" onClick={handleBookmark}>
              <Bookmark className={`w-3.5 h-3.5 ${lesson.progress.bookmarked ? 'text-[#F0A36B] fill-current' : ''}`} />
              <span className="hidden sm:inline">{lesson.progress.bookmarked ? 'Saved' : 'Bookmark'}</span>
            </Button>
            <Button
              size="sm"
              variant={lesson.progress.completed ? 'cyan' : 'primary'}
              onClick={() => handleComplete('lesson')}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {lesson.progress.completed ? 'Completed' : `Complete (+${lesson.xpReward} XP)`}
            </Button>
          </div>
        </div>
      </div>

      {/* THREE-COLUMN LEARNING ENVIRONMENT */}
      <div className="flex-1 flex items-start">
        {/* MOBILE SYLLABUS DRAWER */}
        {mobileNavOpen && courseNav && (
          <div
            className="md:hidden fixed inset-0 top-[106px] z-40 bg-black/55"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileNavOpen(false);
            }}
          >
            <aside className="h-full w-72 max-w-[85vw] overflow-y-auto border-r border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 space-y-4 shadow-2xl">
              {renderSyllabusContent(() => setMobileNavOpen(false))}
            </aside>
          </div>
        )}

        {/* LEFT SIDEBAR: Course Modules & Expandable Topics */}
        {leftNavOpen && courseNav && (
          <aside className="hidden md:block w-64 shrink-0 sticky top-[106px] max-h-[calc(100vh-106px)] overflow-y-auto border-r border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 space-y-4">
            {renderSyllabusContent()}
          </aside>
        )}

        {/* CENTER COLUMN: Comfortable Editorial Study Content */}
        <article className="flex-1 min-w-0 px-4 sm:px-8 lg:px-12 py-8 max-w-4xl mx-auto space-y-10">
          {/* Header & Intro */}
          <section id="overview" className="space-y-4 pb-8 border-b border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center gap-2">
              <LangBadge language={lesson.language} />
              <DifficultyBadge difficulty={lesson.difficulty} />
              <Badge tone="slate">{lesson.estimatedMinutes} min read</Badge>
              <Badge tone="purple">+{lesson.xpReward} XP</Badge>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">{lesson.title}</h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">{lesson.introduction}</p>

            <div className="grid md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#6488FF]">
                  In Simple English
                </span>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{lesson.simpleExplanation}</p>
              </div>
              <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border-l-2 border-[#A78BFA] border-y border-r border-y-[var(--border-subtle)] border-r-[var(--border-subtle)] space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#A78BFA]">
                  Real-Life Analogy
                </span>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{lesson.realLifeAnalogy}</p>
              </div>
            </div>
          </section>

          {/* Concepts & Syntax */}
          <section id="concepts" className="space-y-5">
            <h2 className="font-display text-xl font-bold">Core Concepts &amp; Syntax</h2>
            <div className="border border-[var(--border-subtle)] rounded-xl divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
              {lesson.concepts.map((c) => (
                <div key={c.term} className="p-4">
                  <span className="text-sm font-semibold text-[#70D6B0]">{c.term}</span>
                  <p className="text-sm text-[var(--text-secondary)] mt-0.5 leading-relaxed">{c.definition}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-[var(--bg-code)] border border-[var(--border-subtle)] p-4">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] block mb-1.5">
                Syntax Blueprint
              </span>
              <pre className="font-mono text-xs sm:text-sm text-[var(--text-primary)] whitespace-pre-wrap leading-6">
                {lesson.syntaxExplanation}
              </pre>
            </div>
          </section>

          {/* Interactive Code Example */}
          {primaryExample && (
            <section id="example" className="space-y-3">
              <h2 className="font-display text-xl font-bold">Code Example &amp; Execution</h2>
              <SmartCodeViewer
                title={primaryExample.title}
                language={lesson.language}
                initialCode={primaryExample.code}
                expectedOutput={primaryExample.expectedOutput || lesson.expectedOutput}
                keywordDictionary={lesson.keywordDictionary}
                highlightedLine={highlightedLine}
                onLineClick={setHighlightedLine}
              />
            </section>
          )}

          {/* Line-by-Line Walkthrough */}
          <section id="walkthrough" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Line-by-Line Walkthrough</h2>
              <span className="text-xs font-mono text-[var(--text-muted)]">Click a row to highlight line</span>
            </div>
            <div className="border border-[var(--border-subtle)] rounded-xl divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
              {lesson.lineByLine.map((item) => {
                const active = highlightedLine === item.line;
                return (
                  <button
                    key={item.line}
                    type="button"
                    onClick={() => setHighlightedLine(item.line)}
                    className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
                      active ? 'bg-[#6488FF]/10' : 'hover:bg-[var(--bg-secondary)]/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[#6488FF]">
                        L{item.line}
                      </span>
                      <code className="text-xs font-mono text-[var(--text-primary)] truncate">{item.code}</code>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] pl-11">{item.explanation}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Common Mistakes */}
          <section id="mistakes" className="p-5 rounded-xl bg-[var(--bg-surface)] border-l-2 border-[#F0A36B] border-y border-r border-y-[var(--border-subtle)] border-r-[var(--border-subtle)] space-y-2.5">
            <h2 className="font-display text-base font-bold flex items-center gap-2 text-[#F0A36B]">
              <AlertTriangle className="w-4 h-4" /> Common Pitfalls
            </h2>
            <ul className="space-y-2">
              {lesson.commonMistakes.map((m, idx) => (
                <li key={idx} className="text-sm text-[var(--text-secondary)] flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#F0A36B] mt-0.5">0{idx + 1}.</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Practical Coding Exercise */}
          <section id="exercise" className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#6488FF]">
                  PRACTICAL EXERCISE
                </span>
                <h2 className="font-display text-lg font-bold">{lesson.practicalExercise.title}</h2>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">{lesson.practicalExercise.prompt}</p>
              </div>
              {lesson.progress.practicalCompleted && <Badge tone="emerald">Passed</Badge>}
            </div>

            <MonacoRunner
              language={lesson.language}
              value={practiceCode}
              onChange={setPracticeCode}
              height="220px"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => setShowPracticeHint((h) => !h)}>
                  <Lightbulb className="w-3.5 h-3.5 text-[#F0A36B]" /> {showPracticeHint ? 'Hide Hint' : 'Hint'}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setPracticeCode(lesson.practicalExercise.starterCode);
                    setPracticeOutput(null);
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </Button>
              </div>
              <Button size="sm" variant="cyan" loading={practiceRunning} onClick={runPractice}>
                <Play className="w-3.5 h-3.5 fill-current" /> Run &amp; Verify
              </Button>
            </div>

            {showPracticeHint && (
              <div className="p-3 rounded-lg bg-[var(--bg-secondary)] border border-[#F0A36B]/30 text-xs text-[var(--text-secondary)]">
                <strong className="text-[#F0A36B]">Hint:</strong> {lesson.practicalExercise.hint}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--border-subtle)]">
              <div className="p-3 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)]">
                <span className="text-[10px] font-mono uppercase text-[var(--text-muted)] block mb-1">
                  Expected Output
                </span>
                <pre className="font-mono text-xs text-[#70D6B0] whitespace-pre-wrap">
                  {lesson.practicalExercise.expectedOutput}
                </pre>
              </div>
              <div className="p-3 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)]">
                <span className="text-[10px] font-mono uppercase text-[var(--text-muted)] block mb-1">
                  Your Output
                </span>
                <pre className="font-mono text-xs text-[var(--text-primary)] whitespace-pre-wrap">
                  {practiceOutput
                    ? practiceOutput.stdout || practiceOutput.compileOutput || practiceOutput.stderr || '(no output)'
                    : 'Run code to inspect output'}
                </pre>
              </div>
            </div>
          </section>

          {/* Debugging Exercise */}
          <section id="debugging" className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#F0A36B]">
                  DEBUGGING DRILL
                </span>
                <h2 className="font-display text-lg font-bold">{lesson.debuggingExercise.title}</h2>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">{lesson.debuggingExercise.prompt}</p>
              </div>
              {lesson.progress.debuggingCompleted && <Badge tone="emerald">Bug Fixed</Badge>}
            </div>

            <MonacoRunner
              language={lesson.language}
              value={debugCode}
              onChange={setDebugCode}
              height="220px"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => setShowDebugHint((h) => !h)}>
                  <Lightbulb className="w-3.5 h-3.5 text-[#F0A36B]" /> {showDebugHint ? 'Hide Hint' : 'Hint'}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setRevealDebugSolution((s) => !s)}>
                  <Eye className="w-3.5 h-3.5" /> {revealDebugSolution ? 'Hide Solution' : 'Reveal Solution'}
                </Button>
              </div>
              <Button size="sm" loading={debugRunning} onClick={runDebug}>
                <Terminal className="w-3.5 h-3.5" /> Test Fix
              </Button>
            </div>

            {showDebugHint && (
              <div className="p-3 rounded-lg bg-[var(--bg-secondary)] border border-[#F0A36B]/30 text-xs text-[var(--text-secondary)]">
                <strong className="text-[#F0A36B]">Hint:</strong> {lesson.debuggingExercise.hint}
              </div>
            )}

            {debugOutput && (
              <div className="p-3 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)] text-xs font-mono space-y-1">
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Expected: {lesson.debuggingExercise.expectedOutput}</span>
                  <span
                    className={
                      debugOutput.stdout.trim() === lesson.debuggingExercise.expectedOutput.trim()
                        ? 'text-[#70D6B0]'
                        : 'text-[#F87171]'
                    }
                  >
                    {debugOutput.status}
                  </span>
                </div>
                <pre className="whitespace-pre-wrap text-[var(--text-primary)]">
                  {debugOutput.stdout || debugOutput.compileOutput || debugOutput.stderr}
                </pre>
              </div>
            )}

            {revealDebugSolution && (
              <div className="p-4 rounded-lg bg-[#70D6B0]/10 border border-[#70D6B0]/30 space-y-2">
                <p className="text-xs font-medium text-[#70D6B0]">
                  Root Cause: {lesson.debuggingExercise.bugExplanation}
                </p>
                <pre className="p-3 rounded-lg bg-[var(--bg-code)] font-mono text-xs text-[var(--text-primary)] overflow-x-auto">
                  {lesson.debuggingExercise.solutionCode}
                </pre>
              </div>
            )}
          </section>

          {/* Topic Quiz */}
          {lesson.quizQuestions.length > 0 && (
            <section id="quiz" className="space-y-4">
              <h2 className="font-display text-xl font-bold">Topic Check</h2>
              <div className="space-y-4">
                {lesson.quizQuestions.map((q, qIdx) => (
                  <div key={q.id} className="p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-3">
                    <p className="text-sm font-semibold">
                      <span className="font-mono text-[#6488FF] mr-2">Q{qIdx + 1}.</span>
                      {q.prompt}
                    </p>
                    {q.codeSnippet && (
                      <pre className="p-3 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)] font-mono text-xs overflow-x-auto">
                        {q.codeSnippet}
                      </pre>
                    )}
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => {
                        const selected = quizAnswers[q.id] === opt;
                        const isCorrect = opt === q.correctAnswer;
                        let cls = 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]';
                        if (quizChecked) {
                          if (isCorrect) cls = 'bg-[#70D6B0]/12 border-[#70D6B0]/40 text-[#70D6B0]';
                          else if (selected) cls = 'bg-[#F87171]/12 border-[#F87171]/40 text-[#F87171]';
                        } else if (selected) {
                          cls = 'bg-[#6488FF]/15 border-[#6488FF]/50 text-[var(--text-primary)]';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => !quizChecked && setQuizAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                            className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizChecked && (
                      <p className="text-xs text-[var(--text-secondary)] bg-[var(--bg-secondary)] p-2.5 rounded-lg">
                        <strong className="text-[#70D6B0]">Explanation:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <Button size="sm" onClick={() => setQuizChecked(true)}>Check Answers</Button>
              </div>
            </section>
          )}

          {/* Revision Notes */}
          <section id="revision" className="p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-2.5">
            <h2 className="font-display text-base font-bold">Quick Revision Notes</h2>
            <ul className="space-y-1.5">
              {lesson.revisionNotes.map((note, idx) => (
                <li key={idx} className="text-sm text-[var(--text-secondary)] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#70D6B0] shrink-0 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Footer Navigation */}
          <footer className="flex items-center justify-between gap-4 pt-4 border-t border-[var(--border-subtle)]">
            {lesson.prevLesson ? (
              <Link to={`/lessons/${lesson.prevLesson.slug}`}>
                <Button variant="secondary" size="sm">
                  <ArrowLeft className="w-3.5 h-3.5" /> {lesson.prevLesson.title}
                </Button>
              </Link>
            ) : (
              <div />
            )}
            {lesson.nextLesson && (
              <Link to={`/lessons/${lesson.nextLesson.slug}`}>
                <Button size="sm">
                  Next: {lesson.nextLesson.title} <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            )}
          </footer>
        </article>

        {/* RIGHT STICKY SIDEBAR: Table of Contents, Key Takeaways & Quick Keyword Reference */}
        <aside className="hidden xl:block w-64 shrink-0 sticky top-[106px] max-h-[calc(100vh-106px)] overflow-y-auto border-l border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-6">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] mb-2">
              On This Page
            </p>
            <nav className="space-y-1 border-l border-[var(--border-subtle)] pl-3">
              {TOC_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className="block text-left text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] py-0.5 transition-colors cursor-pointer"
                >
                  {sec.label}
                </button>
              ))}
            </nav>
          </div>

          {lesson.keywords.length > 0 && (
            <div className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)]">
              <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
                Key Keywords
              </p>
              <div className="flex flex-wrap gap-1.5">
                {lesson.keywords.map((kw) => (
                  <button
                    key={kw.keyword}
                    type="button"
                    onClick={() => setInspectedKeyword(kw)}
                    className={`font-mono text-[11px] px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                      inspectedKeyword?.keyword === kw.keyword
                        ? 'bg-[#A78BFA]/20 border-[#A78BFA]/45 text-[#A78BFA]'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {kw.keyword}
                  </button>
                ))}
              </div>
              {inspectedKeyword && (
                <div className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5 text-xs">
                  <code className="font-mono font-semibold text-[#A78BFA] block">{inspectedKeyword.keyword}</code>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{inspectedKeyword.meaning}</p>
                  <code className="block text-[11px] text-[#70D6B0] bg-[var(--bg-code)] p-1.5 rounded border border-[var(--border-subtle)]">
                    {inspectedKeyword.syntax}
                  </code>
                </div>
              )}
            </div>
          )}

          <div className="space-y-2 pt-4 border-t border-[var(--border-subtle)]">
            <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
              Key Takeaways
            </p>
            <ul className="space-y-1.5">
              {lesson.revisionNotes.slice(0, 3).map((note, idx) => (
                <li key={idx} className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  • {note}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
