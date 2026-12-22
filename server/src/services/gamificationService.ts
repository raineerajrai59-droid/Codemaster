import { db } from '../db/index.js';

export function getLevelTitle(level: number): string {
  if (level <= 1) return 'Syntax Novice';
  if (level === 2) return 'Logic Apprentice';
  if (level === 3) return 'Loop Tactician';
  if (level === 4) return 'Code Builder';
  if (level === 5) return 'Bug Hunter';
  if (level === 6) return 'System Architect';
  return 'CodeMaster Grandmaster';
}

export function getCurrentWeekKey(): string {
  const now = new Date();
  const oneJan = new Date(now.getUTCFullYear(), 0, 1);
  const days = Math.floor((now.getTime() - oneJan.getTime()) / 86_400_000);
  const week = Math.ceil((days + oneJan.getUTCDay() + 1) / 7);
  return `${now.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

export interface ProgressRewardInput {
  activityType: 'lesson' | 'debugging' | 'challenge' | 'quiz' | 'playground';
  title: string;
  language?: string;
  xp: number;
  minutesSpent?: number;
}

/**
 * Updates user XP, level, daily streak, learning_activity log, weekly challenges, and unlocks achievements.
 */
export async function recordActivityAndRewards(
  userId: number,
  input: ProgressRewardInput
): Promise<{
  xpEarned: number;
  newXp: number;
  newLevel: number;
  newStreak: number;
  unlockedBadges: Array<{ slug: string; title: string; xpBonus: number }>;
}> {
  const minutes = Math.max(1, input.minutesSpent ?? 5);

  const userRes = await db.query<{
    xp: number;
    current_streak: number;
    longest_streak: number;
    last_active_date: string | null;
  }>(
    `SELECT xp, current_streak, longest_streak, last_active_date::text
     FROM users WHERE id = $1`,
    [userId]
  );

  const userRow = userRes.rows[0];
  if (!userRow) {
    return { xpEarned: 0, newXp: 0, newLevel: 1, newStreak: 0, unlockedBadges: [] };
  }

  // Compute daily streak delta cleanly via SQL date check
  const dateCheck = await db.query<{
    is_today: boolean;
    is_yesterday: boolean;
  }>(
    `SELECT
       (last_active_date = CURRENT_DATE) AS is_today,
       (last_active_date = CURRENT_DATE - 1) AS is_yesterday
     FROM users WHERE id = $1`,
    [userId]
  );
  const dc = dateCheck.rows[0];
  let newStreak = userRow.current_streak || 0;
  if (!dc?.is_today) {
    newStreak = dc?.is_yesterday ? newStreak + 1 : 1;
  }
  const newLongest = Math.max(userRow.longest_streak || 0, newStreak);

  let totalXpGain = Math.max(0, input.xp);
  let nextXp = userRow.xp + totalXpGain;
  let nextLevel = Math.floor(nextXp / 250) + 1;

  await db.query(
    `UPDATE users
     SET xp = $1,
         level = $2,
         current_streak = $3,
         longest_streak = $4,
         last_active_date = CURRENT_DATE,
         total_learning_minutes = total_learning_minutes + $5,
         updated_at = NOW()
     WHERE id = $6`,
    [nextXp, nextLevel, newStreak, newLongest, minutes, userId]
  );

  await db.query(
    `INSERT INTO learning_activity (user_id, activity_type, title, language, xp_earned, minutes_spent, activity_date)
     VALUES ($1, $2, $3, $4, $5, $6, CURRENT_DATE)`,
    [userId, input.activityType, input.title, input.language || null, input.xp, minutes]
  );

  // Update weekly challenges
  const weekKey = getCurrentWeekKey();
  const metricMap: Record<string, string> = {
    lesson: 'lessons_completed',
    debugging: 'debugging_solved',
    challenge: 'challenges_solved'
  };
  const metricType = metricMap[input.activityType];
  if (metricType && input.xp > 0) {
    const wkRes = await db.query<{ id: number; target_count: number }>(
      `SELECT id, target_count FROM weekly_challenges WHERE metric_type = $1`,
      [metricType]
    );
    for (const wk of wkRes.rows) {
      await db.query(
        `INSERT INTO user_weekly_challenges (user_id, weekly_challenge_id, progress_count, completed, week_key)
         VALUES ($1, $2, 1, $3, $4)
         ON CONFLICT (user_id, weekly_challenge_id, week_key)
         DO UPDATE SET
           progress_count = LEAST($5, user_weekly_challenges.progress_count + 1),
           completed = (user_weekly_challenges.progress_count + 1 >= $5)`,
        [userId, wk.id, 1 >= wk.target_count, weekKey, wk.target_count]
      );
    }
  }

  // Evaluate achievement badges automatically
  const statsRes = await db.query<{
    lessons_completed: string;
    debugging_solved: string;
    challenges_solved: string;
    high_quiz_score: string;
  }>(
    `SELECT
       (SELECT COUNT(*)::text FROM user_progress WHERE user_id = $1 AND completed = TRUE) AS lessons_completed,
       (SELECT COUNT(DISTINCT debugging_id)::text FROM submissions WHERE user_id = $1 AND submission_type = 'debugging' AND status = 'Accepted') AS debugging_solved,
       (SELECT COUNT(DISTINCT problem_id)::text FROM submissions WHERE user_id = $1 AND submission_type = 'challenge' AND status = 'Accepted') AS challenges_solved,
       (SELECT COUNT(*)::text FROM quiz_attempts WHERE user_id = $1 AND accuracy >= 80) AS high_quiz_score`,
    [userId]
  );

  const st = statsRes.rows[0];
  const metricValues: Record<string, number> = {
    lessons_completed: Number(st?.lessons_completed || 0),
    debugging_solved: Number(st?.debugging_solved || 0),
    challenges_solved: Number(st?.challenges_solved || 0),
    high_quiz_score: Number(st?.high_quiz_score || 0),
    streak_days: newStreak,
    total_xp: nextXp
  };

  const candidates = await db.query<{
    id: number;
    slug: string;
    title: string;
    xp_bonus: number;
    criteria_type: string;
    criteria_target: number;
  }>(
    `SELECT a.id, a.slug, a.title, a.xp_bonus, a.criteria_type, a.criteria_target
     FROM achievements a
     WHERE NOT EXISTS (
       SELECT 1 FROM user_achievements ua WHERE ua.user_id = $1 AND ua.achievement_id = a.id
     )`,
    [userId]
  );

  const unlockedBadges: Array<{ slug: string; title: string; xpBonus: number }> = [];
  for (const badge of candidates.rows) {
    const currentVal = metricValues[badge.criteria_type] ?? 0;
    if (currentVal >= badge.criteria_target) {
      await db.query(
        `INSERT INTO user_achievements (user_id, achievement_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [userId, badge.id]
      );
      unlockedBadges.push({ slug: badge.slug, title: badge.title, xpBonus: badge.xp_bonus });
      totalXpGain += badge.xp_bonus;
      nextXp += badge.xp_bonus;
    }
  }

  if (unlockedBadges.length > 0) {
    nextLevel = Math.floor(nextXp / 250) + 1;
    await db.query(`UPDATE users SET xp = $1, level = $2 WHERE id = $3`, [nextXp, nextLevel, userId]);
  }

  return {
    xpEarned: totalXpGain,
    newXp: nextXp,
    newLevel: nextLevel,
    newStreak,
    unlockedBadges
  };
}
