import express from 'express';
import { db } from '../db/index.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', optionalAuth, async (req, res) => {
  const coursesRes = await db.query<{
    id: number;
    slug: string;
    title: string;
    language: string;
    subtitle: string;
    description: string;
    icon: string;
    accent_color: string;
    estimated_hours: number;
    sort_order: number;
  }>(
    `SELECT id, slug, title, language, subtitle, description, icon, accent_color, estimated_hours, sort_order
     FROM courses WHERE is_published = TRUE ORDER BY sort_order ASC`
  );

  const countsRes = await db.query<{
    course_id: number;
    total_lessons: string;
    beginner_count: string;
    intermediate_count: string;
    advanced_count: string;
  }>(
    `SELECT course_id,
            COUNT(*)::text AS total_lessons,
            COUNT(*) FILTER (WHERE difficulty = 'Beginner')::text AS beginner_count,
            COUNT(*) FILTER (WHERE difficulty = 'Intermediate')::text AS intermediate_count,
            COUNT(*) FILTER (WHERE difficulty = 'Advanced')::text AS advanced_count
     FROM lessons
     WHERE is_published = TRUE
     GROUP BY course_id`
  );

  const progressByCourse = new Map<number, number>();
  if (req.user) {
    const progRes = await db.query<{ course_id: number; completed_count: string }>(
      `SELECT l.course_id, COUNT(*)::text AS completed_count
       FROM user_progress up
       JOIN lessons l ON l.id = up.lesson_id
       WHERE up.user_id = $1 AND up.completed = TRUE
       GROUP BY l.course_id`,
      [req.user.id]
    );
    for (const row of progRes.rows) {
      progressByCourse.set(row.course_id, Number(row.completed_count));
    }
  }

  const countMap = new Map(countsRes.rows.map((r) => [r.course_id, r]));

  const courses = coursesRes.rows.map((c) => {
    const counts = countMap.get(c.id);
    const totalLessons = Number(counts?.total_lessons || 0);
    const completedLessons = progressByCourse.get(c.id) || 0;
    return {
      id: c.id,
      slug: c.slug,
      title: c.title,
      language: c.language,
      subtitle: c.subtitle,
      description: c.description,
      icon: c.icon,
      accentColor: c.accent_color,
      estimatedHours: c.estimated_hours,
      totalLessons,
      completedLessons,
      progressPercent: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
      breakdown: {
        beginner: Number(counts?.beginner_count || 0),
        intermediate: Number(counts?.intermediate_count || 0),
        advanced: Number(counts?.advanced_count || 0)
      }
    };
  });

  res.json({ courses });
});

router.get('/:slug', optionalAuth, async (req, res) => {
  const courseRes = await db.query<any>(
    `SELECT id, slug, title, language, subtitle, description, icon, accent_color, estimated_hours
     FROM courses WHERE slug = $1 AND is_published = TRUE`,
    [req.params.slug]
  );

  const course = courseRes.rows[0];
  if (!course) {
    res.status(404).json({ error: 'Course not found.' });
    return;
  }

  const modulesRes = await db.query<any>(
    `SELECT id, slug, title, difficulty, description, sort_order
     FROM modules WHERE course_id = $1 ORDER BY sort_order ASC`,
    [course.id]
  );

  const lessonsRes = await db.query<any>(
    `SELECT l.id, l.module_id, l.slug, l.title, l.language, l.difficulty, l.sort_order,
            l.estimated_minutes, l.xp_reward, l.introduction
     FROM lessons l
     WHERE l.course_id = $1 AND l.is_published = TRUE
     ORDER BY l.sort_order ASC`,
    [course.id]
  );

  const progressMap = new Map<number, { completed: boolean; bookmarked: boolean }>();
  if (req.user) {
    const upRes = await db.query<{ lesson_id: number; completed: boolean; bookmarked: boolean }>(
      `SELECT lesson_id, completed, bookmarked FROM user_progress WHERE user_id = $1`,
      [req.user.id]
    );
    for (const r of upRes.rows) {
      progressMap.set(r.lesson_id, { completed: r.completed, bookmarked: r.bookmarked });
    }
  }

  const modules = modulesRes.rows.map((m) => {
    const modLessons = lessonsRes.rows
      .filter((l) => l.module_id === m.id)
      .map((l) => ({
        id: l.id,
        slug: l.slug,
        title: l.title,
        language: l.language,
        difficulty: l.difficulty,
        estimatedMinutes: l.estimated_minutes,
        xpReward: l.xp_reward,
        introduction: l.introduction,
        completed: progressMap.get(l.id)?.completed || false,
        bookmarked: progressMap.get(l.id)?.bookmarked || false
      }));

    return {
      id: m.id,
      slug: m.slug,
      title: m.title,
      difficulty: m.difficulty,
      description: m.description,
      lessons: modLessons
    };
  });

  const totalLessons = lessonsRes.rows.length;
  const completedLessons = lessonsRes.rows.filter((l) => progressMap.get(l.id)?.completed).length;

  res.json({
    course: {
      id: course.id,
      slug: course.slug,
      title: course.title,
      language: course.language,
      subtitle: course.subtitle,
      description: course.description,
      icon: course.icon,
      accentColor: course.accent_color,
      estimatedHours: course.estimated_hours,
      totalLessons,
      completedLessons,
      progressPercent: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
      modules
    }
  });
});

export default router;
