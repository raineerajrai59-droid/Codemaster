import express from 'express';
import { db } from '../db/index.js';
import { requireAuth } from '../middleware/auth.js';
import { getLevelTitle } from '../services/gamificationService.js';

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const userId = req.user!.id;

  const userRes = await db.query<any>(
    `SELECT id, name, email, role, avatar_color, preferred_language, skill_level,
            daily_goal_minutes, xp, level, current_streak, longest_streak, total_learning_minutes
     FROM users WHERE id = $1`,
    [userId]
  );
  const user = userRes.rows[0];

  const statsRes = await db.query<{
    lessons_completed: string;
    total_lessons: string;
    challenges_solved: string;
    debug_accepted: string;
    debug_total: string;
    today_minutes: string;
  }>(
    `SELECT
       (SELECT COUNT(*)::text FROM user_progress WHERE user_id = $1 AND completed = TRUE) AS lessons_completed,
       (SELECT COUNT(*)::text FROM lessons WHERE is_published = TRUE) AS total_lessons,
       (SELECT COUNT(DISTINCT problem_id)::text FROM submissions WHERE user_id = $1 AND submission_type = 'challenge' AND status = 'Accepted') AS challenges_solved,
       (SELECT COUNT(*)::text FROM submissions WHERE user_id = $1 AND submission_type = 'debugging' AND status = 'Accepted') AS debug_accepted,
       (SELECT COUNT(*)::text FROM submissions WHERE user_id = $1 AND submission_type = 'debugging') AS debug_total,
       (SELECT COALESCE(SUM(minutes_spent), 0)::text FROM learning_activity WHERE user_id = $1 AND activity_date = CURRENT_DATE) AS today_minutes`,
    [userId]
  );
  const s = statsRes.rows[0];
  const debugTotal = Number(s?.debug_total || 0);
  const debugAccepted = Number(s?.debug_accepted || 0);
  const debuggingAccuracy = debugTotal > 0 ? Math.round((debugAccepted / debugTotal) * 100) : 100;

  // Course progress breakdown
  const courseProgRes = await db.query<{
    id: number;
    slug: string;
    title: string;
    language: string;
    accent_color: string;
    total_lessons: string;
    completed_lessons: string;
  }>(
    `SELECT c.id, c.slug, c.title, c.language, c.accent_color,
            COUNT(l.id)::text AS total_lessons,
            COUNT(up.id) FILTER (WHERE up.completed = TRUE)::text AS completed_lessons
     FROM courses c
     LEFT JOIN lessons l ON l.course_id = c.id AND l.is_published = TRUE
     LEFT JOIN user_progress up ON up.lesson_id = l.id AND up.user_id = $1
     WHERE c.is_published = TRUE
     GROUP BY c.id
     ORDER BY c.sort_order ASC`,
    [userId]
  );

  // Weekly 7-day activity series
  const activitySeriesRes = await db.query<{
    day_label: string;
    date_iso: string;
    minutes: string;
    xp: string;
  }>(
    `SELECT TO_CHAR(d::date, 'Dy') AS day_label,
            d::date::text AS date_iso,
            COALESCE(SUM(la.minutes_spent), 0)::text AS minutes,
            COALESCE(SUM(la.xp_earned), 0)::text AS xp
     FROM generate_series(CURRENT_DATE - 6, CURRENT_DATE, INTERVAL '1 day') AS d
     LEFT JOIN learning_activity la ON la.activity_date = d::date AND la.user_id = $1
     GROUP BY d::date
     ORDER BY d::date ASC`,
    [userId]
  );

  // Recent activities
  const recentActRes = await db.query<any>(
    `SELECT id, activity_type, title, language, xp_earned, minutes_spent, created_at
     FROM learning_activity
     WHERE user_id = $1
     ORDER BY created_at DESC LIMIT 8`,
    [userId]
  );

  // Recommended next lesson (prioritize preferred language incomplete lesson, else any incomplete)
  const recRes = await db.query<any>(
    `SELECT l.id, l.slug, l.title, l.language, l.difficulty, l.estimated_minutes, l.xp_reward, c.title AS course_title
     FROM lessons l
     JOIN courses c ON c.id = l.course_id
     LEFT JOIN user_progress up ON up.lesson_id = l.id AND up.user_id = $1
     WHERE l.is_published = TRUE AND COALESCE(up.completed, FALSE) = FALSE
     ORDER BY CASE WHEN l.language = $2 THEN 0 ELSE 1 END, c.sort_order ASC, l.sort_order ASC
     LIMIT 1`,
    [userId, user.preferred_language]
  );

  // Recently viewed & Bookmarked lessons
  const recentViewedRes = await db.query<any>(
    `SELECT l.id, l.slug, l.title, l.language, l.difficulty, up.completed, up.bookmarked, up.last_viewed_at
     FROM user_progress up
     JOIN lessons l ON l.id = up.lesson_id
     WHERE up.user_id = $1
     ORDER BY up.last_viewed_at DESC LIMIT 6`,
    [userId]
  );

  const bookmarkedRes = await db.query<any>(
    `SELECT l.id, l.slug, l.title, l.language, l.difficulty, up.completed
     FROM user_progress up
     JOIN lessons l ON l.id = up.lesson_id
     WHERE up.user_id = $1 AND up.bookmarked = TRUE
     ORDER BY up.last_viewed_at DESC LIMIT 8`,
    [userId]
  );

  // Badges
  const badgesRes = await db.query<any>(
    `SELECT a.id, a.slug, a.title, a.description, a.icon, a.badge_color, a.xp_bonus,
            ua.unlocked_at
     FROM achievements a
     LEFT JOIN user_achievements ua ON ua.achievement_id = a.id AND ua.user_id = $1
     ORDER BY (ua.unlocked_at IS NOT NULL) DESC, a.id ASC`,
    [userId]
  );

  const coursesInProgress = courseProgRes.rows.map((c) => {
    const total = Number(c.total_lessons);
    const done = Number(c.completed_lessons);
    return {
      id: c.id,
      slug: c.slug,
      title: c.title,
      language: c.language,
      accentColor: c.accent_color,
      totalLessons: total,
      completedLessons: done,
      progressPercent: total > 0 ? Math.round((done / total) * 100) : 0
    };
  });

  res.json({
    summary: {
      userName: user.name,
      xp: user.xp,
      level: user.level,
      levelTitle: getLevelTitle(user.level),
      nextLevelXp: user.level * 250,
      totalLearningHours: Number((user.total_learning_minutes / 60).toFixed(1)),
      totalLearningMinutes: user.total_learning_minutes,
      coursesInProgressCount: coursesInProgress.filter((c) => c.completedLessons > 0 && c.progressPercent < 100).length || coursesInProgress.length,
      lessonsCompleted: Number(s?.lessons_completed || 0),
      totalLessons: Number(s?.total_lessons || 0),
      challengesSolved: Number(s?.challenges_solved || 0),
      debuggingAccuracy,
      currentStreak: user.current_streak,
      longestStreak: user.longest_streak,
      dailyGoalMinutes: user.daily_goal_minutes,
      todayMinutes: Number(s?.today_minutes || 0)
    },
    coursesInProgress,
    weeklyActivity: activitySeriesRes.rows.map((r) => ({
      day: r.day_label,
      date: r.date_iso,
      minutes: Number(r.minutes),
      xp: Number(r.xp)
    })),
    recentActivities: recentActRes.rows.map((a) => ({
      id: a.id,
      type: a.activity_type,
      title: a.title,
      language: a.language,
      xpEarned: a.xp_earned,
      minutesSpent: a.minutes_spent,
      createdAt: a.created_at
    })),
    recommendedLesson: recRes.rows[0]
      ? {
          id: recRes.rows[0].id,
          slug: recRes.rows[0].slug,
          title: recRes.rows[0].title,
          language: recRes.rows[0].language,
          difficulty: recRes.rows[0].difficulty,
          estimatedMinutes: recRes.rows[0].estimated_minutes,
          xpReward: recRes.rows[0].xp_reward,
          courseTitle: recRes.rows[0].course_title
        }
      : null,
    recentlyViewed: recentViewedRes.rows,
    bookmarkedLessons: bookmarkedRes.rows,
    badges: badgesRes.rows.map((b) => ({
      id: b.id,
      slug: b.slug,
      title: b.title,
      description: b.description,
      icon: b.icon,
      badgeColor: b.badge_color,
      xpBonus: b.xp_bonus,
      unlocked: Boolean(b.unlocked_at),
      unlockedAt: b.unlocked_at
    }))
  });
});

export default router;
