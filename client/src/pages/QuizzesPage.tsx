import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Clock, Play, RotateCcw, XCircle } from 'lucide-react';
import { Badge, Button, Card, DifficultyBadge, LangBadge, ProgressBar } from '../components/ui/Primitives';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../lib/api';
import { Language } from '../types';

interface QuizQuestion {
  id: number;
  language: Language;
  difficulty: string;
  topic: string;
  questionType: 'mcq' | 'output_prediction' | 'find_error' | 'fill_blank';
  prompt: string;
  codeSnippet: string;
  options: string[];
}

interface QuizReport {
  score: number;
  totalQuestions: number;
  incorrectCount: number;
  accuracy: number;
  durationSeconds: number;
  weakTopics: string[];
  reviewed: Array<{
    questionId: number;
    prompt: string;
    codeSnippet: string;
    topic: string;
    selectedAnswer: string;
    correctAnswer: string;
    correct: boolean;
    explanation: string;
  }>;
}

export function QuizzesPage() {
  const { user, refreshUser } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const [language, setLanguage] = useState<Language>('python');
  const [difficulty, setDifficulty] = useState<string>('all');
  const [questionCount, setQuestionCount] = useState(5);
  const [timedMode, setTimedMode] = useState(true);

  const [stage, setStage] = useState<'setup' | 'active' | 'report'>('setup');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<QuizReport | null>(null);
  const [pastAttempts, setPastAttempts] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      apiRequest<{ attempts: any[] }>('/quizzes/attempts')
        .then((res) => setPastAttempts(res.attempts))
        .catch(() => undefined);
    }
  }, [user]);

  useEffect(() => {
    if (stage !== 'active') return;
    const timer = setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (timedMode) {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(timer);
            handleSubmitQuiz();
            return 0;
          }
          return s - 1;
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [stage, timedMode]);

  const handleStart = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ language, limit: String(questionCount) });
      if (difficulty !== 'all') params.set('difficulty', difficulty);
      const res = await apiRequest<{ questions: QuizQuestion[] }>(`/quizzes/questions?${params.toString()}`);
      if (res.questions.length === 0) {
        notify({ title: 'No quiz questions matched that filter', variant: 'info' });
        return;
      }
      setQuestions(res.questions);
      setAnswers({});
      setElapsedSeconds(0);
      setSecondsLeft(res.questions.length * 45);
      setReport(null);
      setStage('active');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuiz = async () => {
    if (!user) {
      notify({ title: 'Sign in to evaluate and save quiz scores', variant: 'info' });
      navigate('/login');
      return;
    }
    setLoading(true);
    try {
      const payloadAnswers = questions.map((q) => ({
        questionId: q.id,
        selectedAnswer: answers[q.id] || ''
      }));
      const res = await apiRequest<{ report: QuizReport; rewards: any }>('/quizzes/submit', {
        method: 'POST',
        body: JSON.stringify({
          language,
          topic: `${language.toUpperCase()} ${difficulty === 'all' ? 'Mixed' : difficulty} Assessment`,
          durationSeconds: elapsedSeconds,
          answers: payloadAnswers
        })
      });
      setReport(res.report);
      setStage('report');
      await refreshUser();
      if (res.rewards) {
        notify({ title: `Quiz Graded · +${res.rewards.xpEarned} XP`, variant: 'xp' });
      }
      apiRequest<{ attempts: any[] }>('/quizzes/attempts')
        .then((a) => setPastAttempts(a.attempts))
        .catch(() => undefined);
    } catch (err) {
      notify({ title: 'Failed to submit quiz', message: err instanceof Error ? err.message : '', variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="p-4 sm:p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      <header className="pb-5 border-b border-[var(--border-subtle)] space-y-1.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA]">
          TOPIC ASSESSMENT
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Quizzes &amp; Diagnostic Checks</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Multiple-choice, output prediction, find-the-error, and fill-in-the-blank drills with instant review.
        </p>
      </header>

      {stage === 'setup' && (
        <div className="grid md:grid-cols-12 gap-6 items-start">
          <Card className="md:col-span-7 space-y-5">
            <h2 className="font-display font-bold text-lg">Configure Assessment</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Language</label>
                <select value={language} onChange={(e) => setLanguage(e.target.value as Language)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm">
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="c">C</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Difficulty</label>
                <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm">
                  <option value="all">Mixed Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-mono text-[var(--text-muted)] block mb-1.5">Length</label>
                <select value={questionCount} onChange={(e) => setQuestionCount(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm">
                  <option value={5}>5 Questions</option>
                  <option value={8}>8 Questions</option>
                  <option value={10}>10 Questions</option>
                </select>
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2.5 p-2 rounded-lg cm-elevated w-full cursor-pointer text-sm">
                  <input type="checkbox" checked={timedMode} onChange={(e) => setTimedMode(e.target.checked)} className="accent-[#6488FF]" />
                  Timed Mode
                </label>
              </div>
            </div>

            <Button loading={loading} onClick={handleStart} className="w-full">
              <Play className="w-3.5 h-3.5 fill-current" /> Start Assessment
            </Button>
          </Card>

          <Card className="md:col-span-5 space-y-3">
            <h2 className="font-display font-bold text-base">Recent Attempts</h2>
            {pastAttempts.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">No attempts logged yet.</p>
            ) : (
              <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-lg overflow-hidden">
                {pastAttempts.slice(0, 6).map((a) => (
                  <div key={a.id} className="p-3 bg-[var(--bg-secondary)] text-xs flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[var(--text-primary)]">{a.topic}</p>
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">{a.score}/{a.totalQuestions} correct</p>
                    </div>
                    <Badge tone={a.accuracy >= 80 ? 'emerald' : 'amber'}>{a.accuracy}%</Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}

      {stage === 'active' && (
        <div className="space-y-5">
          <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 sticky top-16 z-30">
            <div className="flex items-center gap-3">
              <LangBadge language={language} />
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                {Object.keys(answers).length} / {questions.length} answered
              </span>
            </div>
            <div className="flex items-center gap-3">
              {timedMode && (
                <Badge tone={secondsLeft < 30 ? 'rose' : 'blue'}>
                  <Clock className="w-3 h-3" /> {formatClock(secondsLeft)}
                </Badge>
              )}
              <Button size="sm" loading={loading} onClick={handleSubmitQuiz}>Submit Quiz</Button>
            </div>
          </div>

          <ProgressBar value={Object.keys(answers).length} max={questions.length} />

          <div className="space-y-4">
            {questions.map((q, idx) => (
              <Card key={q.id} className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="blue">Q{idx + 1}</Badge>
                  <Badge tone="purple">{q.questionType.replace('_', ' ')}</Badge>
                  <DifficultyBadge difficulty={q.difficulty} />
                  <span className="text-xs font-mono text-[var(--text-muted)]">{q.topic}</span>
                </div>
                <p className="font-semibold text-sm sm:text-base">{q.prompt}</p>
                {q.codeSnippet && (
                  <pre className="p-3.5 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)] font-mono text-xs overflow-x-auto">
                    {q.codeSnippet}
                  </pre>
                )}

                <div className="grid sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                      className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
                        answers[q.id] === opt
                          ? 'bg-[#6488FF]/15 border-[#6488FF] text-[var(--text-primary)] font-medium'
                          : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {stage === 'report' && report && (
        <div className="space-y-6">
          <Card className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#70D6B0] uppercase">Performance Report</span>
                <h2 className="font-display text-2xl font-bold">
                  Score: {report.score} / {report.totalQuestions} ({report.accuracy}% Accuracy)
                </h2>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  Correct: {report.score} · Incorrect: {report.incorrectCount} · Duration: {formatClock(report.durationSeconds)}
                </p>
              </div>
              <Button variant="secondary" onClick={() => setStage('setup')}>
                <RotateCcw className="w-3.5 h-3.5" /> New Assessment
              </Button>
            </div>

            {report.weakTopics.length > 0 && (
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#F0A36B] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Focus Areas:
                </span>
                {report.weakTopics.map((topic) => (
                  <Badge key={topic} tone="amber">{topic}</Badge>
                ))}
              </div>
            )}
          </Card>

          <div className="space-y-3">
            {report.reviewed.map((item, idx) => (
              <Card key={item.questionId} className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--text-muted)]">Q{idx + 1} · {item.topic}</span>
                  {item.correct ? (
                    <Badge tone="emerald"><CheckCircle2 className="w-3 h-3" /> Correct</Badge>
                  ) : (
                    <Badge tone="rose"><XCircle className="w-3 h-3" /> Incorrect</Badge>
                  )}
                </div>
                <p className="text-sm font-semibold">{item.prompt}</p>
                <div className="text-xs space-y-1.5">
                  <p>Your Answer: <span className={item.correct ? 'text-[#70D6B0]' : 'text-[#F87171]'}>{item.selectedAnswer || '(No answer)'}</span></p>
                  {!item.correct && <p>Correct Answer: <span className="text-[#70D6B0] font-semibold">{item.correctAnswer}</span></p>}
                  <p className="p-2.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                    <strong className="text-[#6488FF]">Explanation:</strong> {item.explanation}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
