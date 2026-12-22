import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, Bookmark, CheckCircle2, Circle } from 'lucide-react';
import { CertificateModal } from '../components/certificates/CertificateModal';
import { Button, DifficultyBadge, LangBadge, ProgressBar, Spinner } from '../components/ui/Primitives';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../lib/api';

interface CourseDetail {
  id: number;
  slug: string;
  title: string;
  language: string;
  subtitle: string;
  description: string;
  estimatedHours: number;
  totalLessons: number;
  completedLessons: number;
  progressPercent: number;
  modules: Array<{
    id: number;
    slug: string;
    title: string;
    difficulty: string;
    description: string;
    lessons: Array<{
      id: number;
      slug: string;
      title: string;
      language: string;
      difficulty: string;
      estimatedMinutes: number;
      xpReward: number;
      introduction: string;
      completed: boolean;
      bookmarked: boolean;
    }>;
  }>;
}

export function CourseDetailPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [certOpen, setCertOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    apiRequest<{ course: CourseDetail }>(`/courses/${slug}`)
      .then((res) => setCourse(res.course))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Spinner label="Loading syllabus..." />;
  if (!course) return <div className="p-8 text-center text-[var(--text-muted)]">Course not found.</div>;

  const firstIncomplete =
    course.modules.flatMap((m) => m.lessons).find((l) => !l.completed) || course.modules[0]?.lessons[0];

  return (
    <div className="p-4 sm:p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      <Link to="/courses" className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)]">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Courses
      </Link>

      {/* Editorial Syllabus Header */}
      <header className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--text-muted)]">
              <LangBadge language={course.language} />
              <span>{course.modules.length} modules</span>
              <span>·</span>
              <span>{course.totalLessons} lessons</span>
              <span>·</span>
              <span>~{course.estimatedHours}h</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">{course.title}</h1>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{course.description}</p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <Button variant="secondary" size="sm" onClick={() => setCertOpen(true)}>
              <Award className="w-3.5 h-3.5 text-[#F0A36B]" />
              Certificate
            </Button>
            {firstIncomplete && (
              <Link to={`/lessons/${firstIncomplete.slug}`}>
                <Button size="sm">
                  {course.completedLessons > 0 ? 'Continue Learning' : 'Start Track'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            )}
          </div>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-[var(--text-muted)]">
              {course.completedLessons} / {course.totalLessons} lessons completed
            </span>
            <span className="text-[var(--text-primary)]">{course.progressPercent}%</span>
          </div>
          <ProgressBar value={course.completedLessons} max={course.totalLessons} />
        </div>
      </header>

      {/* Modules Breakdown */}
      <div className="space-y-6">
        {course.modules.map((mod, mIdx) => (
          <section key={mod.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
            <div className="px-5 py-4 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="font-mono text-[11px] font-semibold text-[#6488FF]">
                    MODULE 0{mIdx + 1}
                  </span>
                  <DifficultyBadge difficulty={mod.difficulty} />
                </div>
                <h2 className="font-display text-lg font-bold">{mod.title}</h2>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{mod.description}</p>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                {mod.lessons.filter((l) => l.completed).length}/{mod.lessons.length} done
              </span>
            </div>

            <div className="divide-y divide-[var(--border-subtle)]">
              {mod.lessons.map((lesson, lIdx) => (
                <Link
                  key={lesson.id}
                  to={`/lessons/${lesson.slug}`}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[var(--bg-secondary)]/60 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {lesson.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#70D6B0] shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-[var(--border-strong)] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {String(lIdx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-sm font-medium text-[var(--text-primary)] truncate">
                          {lesson.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] line-clamp-1 pl-6">{lesson.introduction}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 text-xs font-mono text-[var(--text-muted)]">
                    {lesson.bookmarked && <Bookmark className="w-3.5 h-3.5 text-[#F0A36B] fill-current" />}
                    <span>{lesson.estimatedMinutes}m</span>
                    <span className="text-[#A78BFA]">+{lesson.xpReward}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <CertificateModal
        open={certOpen}
        onClose={() => setCertOpen(false)}
        recipientName={user?.name || 'CodeMaster Learner'}
        courseTitle={course.title}
        language={course.language}
        completedLessons={course.completedLessons}
        totalLessons={course.totalLessons}
        eligible={course.totalLessons > 0 && course.completedLessons >= course.totalLessons}
      />
    </div>
  );
}
