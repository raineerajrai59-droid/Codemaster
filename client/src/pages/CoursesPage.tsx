import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { DifficultyBadge, LangBadge, ProgressBar, Spinner } from '../components/ui/Primitives';
import { apiRequest } from '../lib/api';
import { CourseSummary, Language } from '../types';

interface LessonListItem {
  id: number;
  slug: string;
  title: string;
  language: Language;
  difficulty: string;
  estimatedMinutes: number;
  xpReward: number;
  introduction: string;
  moduleTitle: string;
  courseSlug: string;
  completed: boolean;
  bookmarked: boolean;
}

const LANGUAGE_IDENTITY: Record<
  Language,
  {
    accent: string;
    secondary: string;
    panelBg: string;
    label: string;
    snippet: string;
  }
> = {
  java: {
    accent: '#F0A36B',
    secondary: '#272930',
    panelBg: 'bg-[#1A1B1F]',
    label: 'WARM ORANGE · CHARCOAL',
    snippet: `public final class StreamLab {\n    public static void main(String[] args) {\n        List.of("OOP", "JVM", "Streams")\n            .forEach(System.out::println);\n    }\n}`
  },
  python: {
    accent: '#6488FF',
    secondary: '#EAB308',
    panelBg: 'bg-[#151822]',
    label: 'MUTED BLUE · YELLOW',
    snippet: `def summarize(scores: list[int]) -> dict:\n    return {\n        "top": max(scores),\n        "passed": [s for s in scores if s >= 80],\n    }`
  },
  c: {
    accent: '#70D6B0',
    secondary: '#94A3B8',
    panelBg: 'bg-[#15191A]',
    label: 'MINT GREEN · GRAPHITE',
    snippet: `typedef struct Node {\n    int value;\n    struct Node *next;\n} Node;\n\nvoid push(Node **head, int val);`
  }
};

export function CoursesPage() {
  const [courses, setCourses] = useState<CourseSummary[]>([]);
  const [lessons, setLessons] = useState<LessonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [langFilter, setLangFilter] = useState<string>('all');
  const [diffFilter, setDiffFilter] = useState<string>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    Promise.all([
      apiRequest<{ courses: CourseSummary[] }>('/courses'),
      apiRequest<{ lessons: LessonListItem[] }>('/lessons')
    ])
      .then(([cRes, lRes]) => {
        setCourses(cRes.courses);
        setLessons(lRes.lessons);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner label="Loading curriculum tracks..." />;

  const filteredLessons = lessons.filter((l) => {
    if (langFilter !== 'all' && l.language !== langFilter) return false;
    if (diffFilter !== 'all' && l.difficulty !== diffFilter) return false;
    if (
      query.trim() &&
      !l.title.toLowerCase().includes(query.toLowerCase()) &&
      !l.introduction.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto space-y-12">
      {/* Magazine Editorial Header */}
      <header className="border-b border-[var(--border-subtle)] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6488FF]">
            CURRICULUM EDITION
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Three complete tracks, engineered from syntax to systems.
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Every track spans 3 structured modules—Beginner, Intermediate, and Advanced—combining reading, live sandbox runs, and test-driven debugging.
          </p>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs text-[var(--text-muted)] shrink-0">
          <div>
            <span className="text-lg font-bold text-[var(--text-primary)] block">{courses.length}</span>
            Tracks
          </div>
          <div className="h-8 w-px bg-[var(--border-subtle)]" />
          <div>
            <span className="text-lg font-bold text-[var(--text-primary)] block">{lessons.length}</span>
            Lessons
          </div>
          <div className="h-8 w-px bg-[var(--border-subtle)]" />
          <div>
            <span className="text-lg font-bold text-[var(--text-primary)] block">9</span>
            Modules
          </div>
        </div>
      </header>

      {/* Editorial Language Showcase Rows (Distinct per-language identity) */}
      <section className="space-y-6">
        {courses.map((course, idx) => {
          const identity = LANGUAGE_IDENTITY[course.language] || LANGUAGE_IDENTITY.python;
          const isEven = idx % 2 === 1;
          return (
            <article
              key={course.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden grid lg:grid-cols-12"
            >
              {/* Editorial Info Column */}
              <div
                className={`lg:col-span-7 min-w-0 p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                  isEven ? 'lg:order-2' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: identity.accent }}
                      />
                      <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                        Track 0{idx + 1} · {course.language.toUpperCase()}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      3 modules · ~{course.estimatedHours}h
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold">{course.title}</h2>
                    <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed max-w-xl">
                      {course.description}
                    </p>
                  </div>

                  {/* Level Breakdown */}
                  <div className="grid grid-cols-3 gap-3 pt-1">
                    {[
                      ['Beginner', course.breakdown.beginner],
                      ['Intermediate', course.breakdown.intermediate],
                      ['Advanced', course.breakdown.advanced]
                    ].map(([lvl, cnt]) => (
                      <div
                        key={String(lvl)}
                        className="px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
                      >
                        <span className="text-[11px] font-mono text-[var(--text-muted)] block">{lvl}</span>
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {cnt} lessons
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress + Continue Action */}
                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1 space-y-1.5 max-w-sm">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[var(--text-muted)]">
                        {course.completedLessons} / {course.totalLessons} completed
                      </span>
                      <span style={{ color: identity.accent }}>{course.progressPercent}%</span>
                    </div>
                    <ProgressBar
                      value={course.completedLessons}
                      max={course.totalLessons}
                      colorClass={
                        course.language === 'java'
                          ? 'bg-[#F0A36B]'
                          : course.language === 'python'
                            ? 'bg-[#6488FF]'
                            : 'bg-[#70D6B0]'
                      }
                    />
                  </div>

                  <Link
                    to={`/courses/${course.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] text-[var(--text-primary)] transition-colors shrink-0"
                  >
                    {course.completedLessons > 0 ? 'Continue Learning' : 'Open Syllabus'}
                    <ArrowRight className="w-4 h-4" style={{ color: identity.accent }} />
                  </Link>
                </div>
              </div>

              {/* Code Motif Column */}
              <div
                className={`lg:col-span-5 min-w-0 ${identity.panelBg} border-t lg:border-t-0 ${
                  isEven ? 'lg:border-r lg:order-1' : 'lg:border-l'
                } border-[var(--border-subtle)] p-6 flex flex-col justify-between gap-4`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span style={{ color: identity.accent }}>{course.language.toUpperCase()} SPECIMEN</span>
                  <span className="text-[#71717A]">{course.totalLessons} topics</span>
                </div>

                <pre className="font-mono text-xs leading-6 text-[#E4E4E7] overflow-x-auto py-2">
                  {identity.snippet}
                </pre>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] font-mono text-[#A1A1AA]">
                  <span>{course.subtitle.split(' to ')[0]}</span>
                  <span
                    className="px-2 py-0.5 rounded border text-[10px]"
                    style={{
                      color: identity.accent,
                      borderColor: `${identity.accent}44`
                    }}
                  >
                    3 MODULES
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Topic Directory Index */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[var(--border-subtle)]">
          <div>
            <h2 className="font-display text-xl font-bold">Complete Topic Index ({filteredLessons.length})</h2>
            <p className="text-xs text-[var(--text-muted)]">Filter directly across every lesson in the database.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-2.5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter topics..."
                className="pl-8 pr-3 py-1.5 rounded-lg cm-elevated text-xs sm:text-sm w-48 focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40"
              />
            </div>
            <select
              value={langFilter}
              onChange={(e) => setLangFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg cm-elevated text-xs sm:text-sm"
            >
              <option value="all">All Languages</option>
              <option value="java">Java</option>
              <option value="python">Python</option>
              <option value="c">C</option>
            </select>
            <select
              value={diffFilter}
              onChange={(e) => setDiffFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg cm-elevated text-xs sm:text-sm"
            >
              <option value="all">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div className="border border-[var(--border-subtle)] rounded-xl overflow-hidden divide-y divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {filteredLessons.map((lesson) => (
            <Link
              key={lesson.id}
              to={`/lessons/${lesson.slug}`}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 hover:bg-[var(--bg-secondary)] transition-colors"
            >
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${
                    lesson.completed ? 'text-[#70D6B0]' : 'text-[var(--border-strong)]'
                  }`}
                />
                <div className="min-w-0">
                  <span className="text-sm font-medium text-[var(--text-primary)] block truncate">
                    {lesson.title}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] line-clamp-1">{lesson.introduction}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 pl-7 sm:pl-0">
                <LangBadge language={lesson.language} />
                <DifficultyBadge difficulty={lesson.difficulty} />
                <span className="text-[11px] font-mono text-[var(--text-muted)] w-12 text-right">
                  {lesson.estimatedMinutes}m
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
