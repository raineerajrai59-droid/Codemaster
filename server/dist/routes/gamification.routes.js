import express from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { getCurrentWeekKey, getLevelTitle } from '../services/gamificationService.js';
const router = express.Router();
router.get('/leaderboard', optionalAuth, async (req, res) => {
    const leaders = await db.query(`SELECT u.id, u.name, u.avatar_color, u.xp, u.level, u.current_streak, u.preferred_language,
            (SELECT COUNT(*)::text FROM user_progress up WHERE up.user_id = u.id AND up.completed = TRUE) AS lessons_done,
            (SELECT COUNT(DISTINCT problem_id)::text FROM submissions s WHERE s.user_id = u.id AND s.submission_type = 'challenge' AND s.status = 'Accepted') AS challenges_done
     FROM users u
     WHERE u.is_active = TRUE
     ORDER BY u.xp DESC, u.current_streak DESC
     LIMIT 25`);
    res.json({
        leaderboard: leaders.rows.map((r, index) => ({
            rank: index + 1,
            id: r.id,
            name: r.name,
            avatarColor: r.avatar_color,
            xp: r.xp,
            level: r.level,
            levelTitle: getLevelTitle(r.level),
            streak: r.current_streak,
            preferredLanguage: r.preferred_language,
            lessonsDone: Number(r.lessons_done),
            challengesDone: Number(r.challenges_done),
            isCurrentUser: req.user?.id === r.id
        }))
    });
});
router.get('/overview', requireAuth, async (req, res) => {
    const userId = req.user.id;
    const weekKey = getCurrentWeekKey();
    const weeklyRes = await db.query(`SELECT wc.id, wc.slug, wc.title, wc.description, wc.metric_type, wc.target_count, wc.xp_bonus,
            COALESCE(uwc.progress_count, 0) AS progress_count,
            COALESCE(uwc.completed, FALSE) AS completed,
            COALESCE(uwc.claimed, FALSE) AS claimed
     FROM weekly_challenges wc
     LEFT JOIN user_weekly_challenges uwc
       ON uwc.weekly_challenge_id = wc.id AND uwc.user_id = $1 AND uwc.week_key = $2
     ORDER BY wc.id ASC`, [userId, weekKey]);
    const certsRes = await db.query(`SELECT c.id, c.slug, c.title, c.language,
            COUNT(l.id)::text AS total_lessons,
            COUNT(up.id) FILTER (WHERE up.completed = TRUE)::text AS completed_lessons
     FROM courses c
     LEFT JOIN lessons l ON l.course_id = c.id AND l.is_published = TRUE
     LEFT JOIN user_progress up ON up.lesson_id = l.id AND up.user_id = $1
     WHERE c.is_published = TRUE
     GROUP BY c.id
     ORDER BY c.sort_order ASC`, [userId]);
    res.json({
        weekKey,
        weeklyChallenges: weeklyRes.rows.map((w) => ({
            id: w.id,
            slug: w.slug,
            title: w.title,
            description: w.description,
            metricType: w.metric_type,
            targetCount: w.target_count,
            xpBonus: w.xp_bonus,
            progressCount: w.progress_count,
            completed: w.completed,
            claimed: w.claimed
        })),
        certificates: certsRes.rows.map((c) => {
            const total = Number(c.total_lessons);
            const done = Number(c.completed_lessons);
            const percent = total > 0 ? Math.round((done / total) * 100) : 0;
            return {
                courseId: c.id,
                courseSlug: c.slug,
                courseTitle: c.title,
                language: c.language,
                totalLessons: total,
                completedLessons: done,
                progressPercent: percent,
                eligible: total > 0 && done >= total,
                recipientName: req.user.name
            };
        })
    });
});
const claimSchema = z.object({
    weeklyChallengeId: z.number().int().positive()
});
router.post('/weekly/claim', requireAuth, validateBody(claimSchema), async (req, res) => {
    const userId = req.user.id;
    const { weeklyChallengeId } = req.body;
    const weekKey = getCurrentWeekKey();
    const rowRes = await db.query(`SELECT uwc.id, uwc.completed, uwc.claimed, wc.xp_bonus
     FROM user_weekly_challenges uwc
     JOIN weekly_challenges wc ON wc.id = uwc.weekly_challenge_id
     WHERE uwc.user_id = $1 AND uwc.weekly_challenge_id = $2 AND uwc.week_key = $3`, [userId, weeklyChallengeId, weekKey]);
    const row = rowRes.rows[0];
    if (!row || !row.completed) {
        res.status(400).json({ error: 'Weekly challenge not yet completed.' });
        return;
    }
    if (row.claimed) {
        res.status(400).json({ error: 'Bonus already claimed.' });
        return;
    }
    await db.query('UPDATE user_weekly_challenges SET claimed = TRUE WHERE id = $1', [row.id]);
    const updatedUser = await db.query(`UPDATE users
     SET xp = xp + $1, level = FLOOR((xp + $1) / 250) + 1
     WHERE id = $2 RETURNING xp, level`, [row.xp_bonus, userId]);
    res.json({
        claimed: true,
        xpBonus: row.xp_bonus,
        newXp: updatedUser.rows[0].xp,
        newLevel: updatedUser.rows[0].level
    });
});
export default router;
