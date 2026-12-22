import express from 'express';
import { db } from '../db/index.js';

const router = express.Router();

router.get('/stats', async (_req, res) => {
  const resCounts = await db.query<{
    lessons: string;
    debugging: string;
    challenges: string;
    quizzes: string;
    learners: string;
    submissions: string;
  }>(
    `SELECT
       (SELECT COUNT(*)::text FROM lessons WHERE is_published = TRUE) AS lessons,
       (SELECT COUNT(*)::text FROM debugging_questions) AS debugging,
       (SELECT COUNT(*)::text FROM coding_problems) AS challenges,
       (SELECT COUNT(*)::text FROM quiz_questions) AS quizzes,
       (SELECT COUNT(*)::text FROM users) AS learners,
       (SELECT COUNT(*)::text FROM submissions) AS submissions`
  );

  const r = resCounts.rows[0];
  res.json({
    lessonsCount: Number(r?.lessons || 0),
    debuggingCount: Number(r?.debugging || 0),
    challengesCount: Number(r?.challenges || 0),
    quizzesCount: Number(r?.quizzes || 0),
    learnersCount: Number(r?.learners || 0),
    submissionsCount: Number(r?.submissions || 0)
  });
});

export default router;
