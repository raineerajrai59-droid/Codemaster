import express from 'express';
import { z } from 'zod';
import { KEYWORDS_DICTIONARY } from '../data/curriculum/keywordsDictionary.js';
import { db } from '../db/index.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { recordActivityAndRewards } from '../services/gamificationService.js';

const router = express.Router();

router.get('/', optionalAuth, async (req, res) => {
  const { language, difficulty, q } = req.query as {
    language?: string;
    difficulty?: string;
    q?: string;
  };

  const conditions: string[] = ['l.is_published = TRUE'];
  const params: unknown[] = [];

  if (language && ['java', 'python', 'c'].includes(language)) {
    params.push(language);
    conditions.push(`l.language = $${params.length}`);
  }
  if (difficulty && ['Beginner', 'Intermediate', 'Advanced'].includes(difficulty)) {
    params.push(difficulty);
    conditions.push(`l.difficulty = $${params.length}`);
  }
  if (q && q.trim()) {
    params.push(`%${q.trim().toLowerCase()}%`);
    conditions.push(`(LOWER(l.title) LIKE $${params.length} OR LOWER(l.introduction) LIKE $${params.length})`);
  }

  const sql = `
    SELECT l.id, l.slug, l.title, l.language, l.difficulty, l.estimated_minutes, l.xp_reward,
           l.introduction, m.title AS module_title, c.slug AS course_slug
    FROM lessons l
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = l.course_id
    WHERE ${conditions.join(' AND ')}
    ORDER BY c.sort_order ASC, l.sort_order ASC
  `;

  const result = await db.query<any>(sql, params);

  const progressMap = new Map<number, { completed: boolean; bookmarked: boolean }>();
  if (req.user) {
    const up = await db.query<{ lesson_id: number; completed: boolean; bookmarked: boolean }>(
      'SELECT lesson_id, completed, bookmarked FROM user_progress WHERE user_id = $1',
      [req.user.id]
    );
    for (const r of up.rows) {
      progressMap.set(r.lesson_id, { completed: r.completed, bookmarked: r.bookmarked });
    }
  }

  res.json({
    lessons: result.rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      language: r.language,
      difficulty: r.difficulty,
      estimatedMinutes: r.estimated_minutes,
      xpReward: r.xp_reward,
      introduction: r.introduction,
      moduleTitle: r.module_title,
      courseSlug: r.course_slug,
      completed: progressMap.get(r.id)?.completed || false,
      bookmarked: progressMap.get(r.id)?.bookmarked || false
    }))
  });
});

router.get('/:slug', optionalAuth, async (req, res) => {
  const lessonRes = await db.query<any>(
    `SELECT l.*, m.title AS module_title, c.slug AS course_slug, c.title AS course_title
     FROM lessons l
     JOIN modules m ON m.id = l.module_id
     JOIN courses c ON c.id = l.course_id
     WHERE l.slug = $1 AND l.is_published = TRUE`,
    [req.params.slug]
  );

  const lesson = lessonRes.rows[0];
  if (!lesson) {
    res.status(404).json({ error: 'Lesson not found.' });
    return;
  }

  const examplesRes = await db.query<any>(
    `SELECT id, title, language, code, expected_output, explanation, is_primary
     FROM code_examples WHERE lesson_id = $1 ORDER BY sort_order ASC`,
    [lesson.id]
  );

  const quizzesRes = await db.query<any>(
    `SELECT id, question_type, prompt, code_snippet, options_json, correct_answer, explanation
     FROM quiz_questions WHERE lesson_id = $1 ORDER BY id ASC`,
    [lesson.id]
  );

  // Adjacent lessons in same course for Previous / Next navigation
  const siblingsRes = await db.query<{ id: number; slug: string; title: string; sort_order: number }>(
    `SELECT id, slug, title, sort_order FROM lessons WHERE course_id = $1 AND is_published = TRUE ORDER BY sort_order ASC`,
    [lesson.course_id]
  );
  const idx = siblingsRes.rows.findIndex((s) => s.id === lesson.id);
  const prevLesson = idx > 0 ? siblingsRes.rows[idx - 1] : null;
  const nextLesson = idx >= 0 && idx < siblingsRes.rows.length - 1 ? siblingsRes.rows[idx + 1] : null;

  let progress = { completed: false, practicalCompleted: false, debuggingCompleted: false, bookmarked: false };
  if (req.user) {
    // Record recent view cleanly
    await db.query(
      `INSERT INTO user_progress (user_id, lesson_id, last_viewed_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (user_id, lesson_id) DO UPDATE SET last_viewed_at = NOW()`,
      [req.user.id, lesson.id]
    );
    const progRes = await db.query<any>(
      `SELECT completed, practical_completed, debugging_completed, bookmarked
       FROM user_progress WHERE user_id = $1 AND lesson_id = $2`,
      [req.user.id, lesson.id]
    );
    if (progRes.rows[0]) {
      progress = {
        completed: progRes.rows[0].completed,
        practicalCompleted: progRes.rows[0].practical_completed,
        debuggingCompleted: progRes.rows[0].debugging_completed,
        bookmarked: progRes.rows[0].bookmarked
      };
    }
  }

  // Merge lesson-specific keywords with full language dictionary for interactive lookup
  const langDict = KEYWORDS_DICTIONARY[lesson.language as 'java' | 'python' | 'c'] || {};

  res.json({
    lesson: {
      id: lesson.id,
      slug: lesson.slug,
      title: lesson.title,
      language: lesson.language,
      difficulty: lesson.difficulty,
      moduleTitle: lesson.module_title,
      courseSlug: lesson.course_slug,
      courseTitle: lesson.course_title,
      estimatedMinutes: lesson.estimated_minutes,
      xpReward: lesson.xp_reward,
      introduction: lesson.introduction,
      simpleExplanation: lesson.simple_explanation,
      realLifeAnalogy: lesson.real_life_analogy,
      concepts: lesson.concepts_json,
      syntaxExplanation: lesson.syntax_explanation,
      lineByLine: lesson.line_by_line_json,
      keywords: lesson.keywords_json,
      keywordDictionary: langDict,
      expectedOutput: lesson.expected_output,
      commonMistakes: lesson.common_mistakes_json,
      practicalExercise: lesson.practical_exercise_json,
      debuggingExercise: lesson.debugging_exercise_json,
      revisionNotes: lesson.revision_notes_json,
      codeExamples: examplesRes.rows.map((e) => ({
        id: e.id,
        title: e.title,
        language: e.language,
        code: e.code,
        expectedOutput: e.expected_output,
        explanation: e.explanation,
        isPrimary: e.is_primary
      })),
      quizQuestions: quizzesRes.rows.map((q) => ({
        id: q.id,
        questionType: q.question_type,
        prompt: q.prompt,
        codeSnippet: q.code_snippet,
        options: q.options_json,
        correctAnswer: q.correct_answer,
        explanation: q.explanation
      })),
      progress,
      prevLesson,
      nextLesson
    }
  });
});

router.post('/:id/bookmark', requireAuth, async (req, res) => {
  const lessonId = Number(req.params.id);
  const exists = await db.query<{ id: number }>('SELECT id FROM lessons WHERE id = $1', [lessonId]);
  if (!exists.rows[0]) {
    res.status(404).json({ error: 'Lesson not found.' });
    return;
  }

  const cur = await db.query<{ bookmarked: boolean }>(
    'SELECT bookmarked FROM user_progress WHERE user_id = $1 AND lesson_id = $2',
    [req.user!.id, lessonId]
  );
  const nextState = !(cur.rows[0]?.bookmarked ?? false);

  await db.query(
    `INSERT INTO user_progress (user_id, lesson_id, bookmarked, last_viewed_at)
     VALUES ($1, $2, $3, NOW())
     ON CONFLICT (user_id, lesson_id)
     DO UPDATE SET bookmarked = $3, last_viewed_at = NOW()`,
    [req.user!.id, lessonId, nextState]
  );

  res.json({ bookmarked: nextState });
});

const completeSchema = z.object({
  part: z.enum(['lesson', 'practical', 'debugging']).optional().default('lesson')
});

router.post('/:id/complete', requireAuth, validateBody(completeSchema), async (req, res) => {
  const lessonId = Number(req.params.id);
  const { part } = req.body as z.infer<typeof completeSchema>;

  const lessonRes = await db.query<{
    id: number;
    title: string;
    language: string;
    xp_reward: number;
    estimated_minutes: number;
  }>('SELECT id, title, language, xp_reward, estimated_minutes FROM lessons WHERE id = $1', [lessonId]);
  const lesson = lessonRes.rows[0];
  if (!lesson) {
    res.status(404).json({ error: 'Lesson not found.' });
    return;
  }

  const curRes = await db.query<{
    completed: boolean;
    practical_completed: boolean;
    debugging_completed: boolean;
  }>(
    'SELECT completed, practical_completed, debugging_completed FROM user_progress WHERE user_id = $1 AND lesson_id = $2',
    [req.user!.id, lessonId]
  );
  const cur = curRes.rows[0];

  let xpToAward = 0;
  let activityTitle = '';
  if (part === 'lesson' && !cur?.completed) {
    xpToAward = lesson.xp_reward;
    activityTitle = `Completed lesson: ${lesson.title}`;
  } else if (part === 'practical' && !cur?.practical_completed) {
    xpToAward = 25;
    activityTitle = `Completed coding exercise in ${lesson.title}`;
  } else if (part === 'debugging' && !cur?.debugging_completed) {
    xpToAward = 25;
    activityTitle = `Completed debugging task in ${lesson.title}`;
  }

  const setCompleted = part === 'lesson' ? true : cur?.completed ?? false;
  const setPractical = part === 'practical' ? true : cur?.practical_completed ?? false;
  const setDebugging = part === 'debugging' ? true : cur?.debugging_completed ?? false;

  await db.query(
    `INSERT INTO user_progress (user_id, lesson_id, completed, practical_completed, debugging_completed, completed_at, last_viewed_at)
     VALUES ($1, $2, $3, $4, $5, CASE WHEN $3 THEN NOW() ELSE NULL END, NOW())
     ON CONFLICT (user_id, lesson_id)
     DO UPDATE SET
       completed = $3,
       practical_completed = $4,
       debugging_completed = $5,
       completed_at = COALESCE(user_progress.completed_at, CASE WHEN $3 THEN NOW() ELSE NULL END),
       last_viewed_at = NOW()`,
    [req.user!.id, lessonId, setCompleted, setPractical, setDebugging]
  );

  let rewards = null;
  if (xpToAward > 0) {
    rewards = await recordActivityAndRewards(req.user!.id, {
      activityType: 'lesson',
      title: activityTitle,
      language: lesson.language,
      xp: xpToAward,
      minutesSpent: part === 'lesson' ? lesson.estimated_minutes : 5
    });
  }

  res.json({
    completed: setCompleted,
    practicalCompleted: setPractical,
    debuggingCompleted: setDebugging,
    rewards
  });
});

export default router;
