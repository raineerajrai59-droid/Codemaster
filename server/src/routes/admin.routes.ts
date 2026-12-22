import express from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';

const router = express.Router();

router.use(requireAuth, requireAdmin);

router.get('/analytics', async (_req, res) => {
  const countsRes = await db.query<{
    users_count: string;
    courses_count: string;
    lessons_count: string;
    debugging_count: string;
    challenges_count: string;
    quizzes_count: string;
    submissions_count: string;
    accepted_count: string;
  }>(
    `SELECT
       (SELECT COUNT(*)::text FROM users) AS users_count,
       (SELECT COUNT(*)::text FROM courses) AS courses_count,
       (SELECT COUNT(*)::text FROM lessons) AS lessons_count,
       (SELECT COUNT(*)::text FROM debugging_questions) AS debugging_count,
       (SELECT COUNT(*)::text FROM coding_problems) AS challenges_count,
       (SELECT COUNT(*)::text FROM quiz_questions) AS quizzes_count,
       (SELECT COUNT(*)::text FROM submissions) AS submissions_count,
       (SELECT COUNT(*)::text FROM submissions WHERE status = 'Accepted') AS accepted_count`
  );

  const byLanguageRes = await db.query<{ language: string; submissions: string; accepted: string }>(
    `SELECT language,
            COUNT(*)::text AS submissions,
            COUNT(*) FILTER (WHERE status = 'Accepted')::text AS accepted
     FROM submissions
     GROUP BY language`
  );

  const completionMonitorRes = await db.query<any>(
    `SELECT u.id, u.name, u.email, u.role, u.xp, u.level, u.current_streak, u.is_active,
            COUNT(up.id) FILTER (WHERE up.completed = TRUE)::text AS completed_lessons
     FROM users u
     LEFT JOIN user_progress up ON up.user_id = u.id
     GROUP BY u.id
     ORDER BY u.xp DESC`
  );

  const c = countsRes.rows[0];
  res.json({
    overview: {
      totalUsers: Number(c?.users_count || 0),
      totalCourses: Number(c?.courses_count || 0),
      totalLessons: Number(c?.lessons_count || 0),
      totalDebugging: Number(c?.debugging_count || 0),
      totalChallenges: Number(c?.challenges_count || 0),
      totalQuizzes: Number(c?.quizzes_count || 0),
      totalSubmissions: Number(c?.submissions_count || 0),
      acceptedSubmissions: Number(c?.accepted_count || 0)
    },
    submissionsByLanguage: byLanguageRes.rows.map((r) => ({
      language: r.language.toUpperCase(),
      submissions: Number(r.submissions),
      accepted: Number(r.accepted)
    })),
    users: completionMonitorRes.rows.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      xp: u.xp,
      level: u.level,
      currentStreak: u.current_streak,
      isActive: u.is_active,
      completedLessons: Number(u.completed_lessons)
    }))
  });
});

// User Role / Activation management
const updateUserSchema = z.object({
  role: z.enum(['student', 'admin']).optional(),
  isActive: z.boolean().optional()
});

router.patch('/users/:id', validateBody(updateUserSchema), async (req, res) => {
  const targetId = Number(req.params.id);
  const { role, isActive } = req.body as z.infer<typeof updateUserSchema>;

  if (targetId === req.user!.id && isActive === false) {
    res.status(400).json({ error: 'Cannot deactivate your own admin account.' });
    return;
  }

  const updated = await db.query<any>(
    `UPDATE users
     SET role = COALESCE($1, role),
         is_active = COALESCE($2, is_active),
         updated_at = NOW()
     WHERE id = $3
     RETURNING id, name, email, role, is_active`,
    [role || null, isActive ?? null, targetId]
  );

  if (!updated.rows[0]) {
    res.status(404).json({ error: 'User not found.' });
    return;
  }
  res.json({ user: updated.rows[0] });
});

// Create Course
const courseSchema = z.object({
  slug: z.string().trim().min(2).max(100),
  title: z.string().trim().min(3).max(180),
  language: z.enum(['java', 'python', 'c']),
  subtitle: z.string().trim().min(5),
  description: z.string().trim().min(10),
  accentColor: z.string().default('#3b82f6'),
  estimatedHours: z.number().int().min(1).max(200).default(20)
});

router.post('/courses', validateBody(courseSchema), async (req, res) => {
  const d = req.body as z.infer<typeof courseSchema>;
  const existing = await db.query('SELECT id FROM courses WHERE slug = $1', [d.slug]);
  if (existing.rows.length > 0) {
    res.status(409).json({ error: 'A course with that slug already exists.' });
    return;
  }

  const inserted = await db.query<any>(
    `INSERT INTO courses (slug, title, language, subtitle, description, accent_color, estimated_hours)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    [d.slug, d.title, d.language, d.subtitle, d.description, d.accentColor, d.estimatedHours]
  );

  const course = inserted.rows[0];
  await db.query(
    `INSERT INTO modules (course_id, slug, title, difficulty, description, sort_order)
     VALUES
     ($1, $2, 'Fundamentals', 'Beginner', 'Core building blocks', 1),
     ($1, $3, 'Intermediate Concepts', 'Intermediate', 'Applied patterns', 2),
     ($1, $4, 'Advanced Engineering', 'Advanced', 'Production architecture', 3)`,
    [course.id, `${d.slug}-beg`, `${d.slug}-int`, `${d.slug}-adv`]
  );

  res.status(201).json({ course });
});

// Create / Edit Lesson + Code Example
const lessonSchema = z.object({
  courseId: z.number().int().positive(),
  title: z.string().trim().min(3).max(200),
  slug: z.string().trim().min(3).max(160),
  language: z.enum(['java', 'python', 'c']),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  introduction: z.string().min(10),
  simpleExplanation: z.string().min(10),
  realLifeAnalogy: z.string().min(5),
  syntaxExplanation: z.string().min(5),
  codeTitle: z.string().default('Lesson Example'),
  code: z.string().min(3),
  expectedOutput: z.string().default(''),
  revisionNotes: z.array(z.string()).default([])
});

router.post('/lessons', validateBody(lessonSchema), async (req, res) => {
  const d = req.body as z.infer<typeof lessonSchema>;
  const modRes = await db.query<{ id: number }>(
    `SELECT id FROM modules WHERE course_id = $1 AND difficulty = $2 LIMIT 1`,
    [d.courseId, d.difficulty]
  );
  let moduleId = modRes.rows[0]?.id;
  if (!moduleId) {
    const anyMod = await db.query<{ id: number }>(
      `SELECT id FROM modules WHERE course_id = $1 ORDER BY sort_order ASC LIMIT 1`,
      [d.courseId]
    );
    moduleId = anyMod.rows[0]?.id;
  }
  if (!moduleId) {
    res.status(400).json({ error: 'Target course has no modules.' });
    return;
  }

  const lessonRes = await db.query<any>(
    `INSERT INTO lessons (
      course_id, module_id, slug, title, language, difficulty,
      introduction, simple_explanation, real_life_analogy, syntax_explanation,
      expected_output, revision_notes_json
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb)
    ON CONFLICT (slug) DO UPDATE SET
      title = EXCLUDED.title,
      introduction = EXCLUDED.introduction,
      simple_explanation = EXCLUDED.simple_explanation,
      real_life_analogy = EXCLUDED.real_life_analogy,
      syntax_explanation = EXCLUDED.syntax_explanation,
      expected_output = EXCLUDED.expected_output,
      revision_notes_json = EXCLUDED.revision_notes_json
    RETURNING *`,
    [
      d.courseId,
      moduleId,
      d.slug,
      d.title,
      d.language,
      d.difficulty,
      d.introduction,
      d.simpleExplanation,
      d.realLifeAnalogy,
      d.syntaxExplanation,
      d.expectedOutput,
      JSON.stringify(d.revisionNotes)
    ]
  );

  const lesson = lessonRes.rows[0];
  await db.query('DELETE FROM code_examples WHERE lesson_id = $1', [lesson.id]);
  await db.query(
    `INSERT INTO code_examples (lesson_id, title, language, code, expected_output, explanation)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [lesson.id, d.codeTitle, d.language, d.code, d.expectedOutput, d.simpleExplanation]
  );

  res.status(201).json({ lesson });
});

// Upload standalone code example to an existing lesson
const uploadCodeSchema = z.object({
  lessonId: z.number().int().positive(),
  title: z.string().trim().min(2).max(200),
  language: z.enum(['java', 'python', 'c']),
  code: z.string().min(3),
  expectedOutput: z.string().default(''),
  explanation: z.string().default('')
});

router.post('/code-examples', validateBody(uploadCodeSchema), async (req, res) => {
  const d = req.body as z.infer<typeof uploadCodeSchema>;
  const inserted = await db.query<any>(
    `INSERT INTO code_examples (lesson_id, title, language, code, expected_output, explanation, is_primary)
     VALUES ($1, $2, $3, $4, $5, $6, FALSE) RETURNING *`,
    [d.lessonId, d.title, d.language, d.code, d.expectedOutput, d.explanation]
  );
  res.status(201).json({ codeExample: inserted.rows[0] });
});

// Create Debugging Question
const debugSchema = z.object({
  slug: z.string().trim().min(3).max(160),
  title: z.string().trim().min(3).max(200),
  language: z.enum(['java', 'python', 'c']),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  bugCategory: z.string().trim().min(2).max(80),
  description: z.string().min(10),
  buggyCode: z.string().min(3),
  expectedOutput: z.string().default(''),
  hints: z.array(z.string()).default(['Check the syntax and edge cases carefully.']),
  bugExplanation: z.string().min(5),
  correctedCode: z.string().min(3),
  testInput: z.string().default(''),
  testExpectedOutput: z.string().min(1)
});

router.post('/debugging', validateBody(debugSchema), async (req, res) => {
  const d = req.body as z.infer<typeof debugSchema>;
  const ins = await db.query<any>(
    `INSERT INTO debugging_questions (
      slug, title, language, difficulty, bug_category, description,
      buggy_code, expected_output, hints_json, bug_explanation, corrected_code
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11)
    RETURNING *`,
    [
      d.slug,
      d.title,
      d.language,
      d.difficulty,
      d.bugCategory,
      d.description,
      d.buggyCode,
      d.expectedOutput || d.testExpectedOutput,
      JSON.stringify(d.hints),
      d.bugExplanation,
      d.correctedCode
    ]
  );

  await db.query(
    `INSERT INTO test_cases (debugging_question_id, input_data, expected_output, is_hidden, explanation)
     VALUES ($1, $2, $3, FALSE, 'Primary test case')`,
    [ins.rows[0].id, d.testInput, d.testExpectedOutput]
  );

  res.status(201).json({ question: ins.rows[0] });
});

// Create Coding Challenge
const challengeSchema = z.object({
  slug: z.string().trim().min(3).max(160),
  title: z.string().trim().min(3).max(200),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  category: z.string().trim().min(2).max(80),
  description: z.string().min(10),
  constraints: z.array(z.string()).default(['1 <= N <= 1000']),
  pythonStarter: z.string().min(3),
  javaStarter: z.string().min(3),
  cStarter: z.string().min(3),
  testInput: z.string().default(''),
  testExpectedOutput: z.string().min(1)
});

router.post('/challenges', validateBody(challengeSchema), async (req, res) => {
  const d = req.body as z.infer<typeof challengeSchema>;
  const ins = await db.query<any>(
    `INSERT INTO coding_problems (
      slug, title, difficulty, category, description, constraints_json, examples_json, starter_code_json
    ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, $8::jsonb)
    RETURNING *`,
    [
      d.slug,
      d.title,
      d.difficulty,
      d.category,
      d.description,
      JSON.stringify(d.constraints),
      JSON.stringify([{ input: d.testInput, output: d.testExpectedOutput, explanation: 'Sample case' }]),
      JSON.stringify({ python: d.pythonStarter, java: d.javaStarter, c: d.cStarter })
    ]
  );

  await db.query(
    `INSERT INTO test_cases (coding_problem_id, input_data, expected_output, is_hidden, explanation)
     VALUES ($1, $2, $3, FALSE, 'Sample verification test')`,
    [ins.rows[0].id, d.testInput, d.testExpectedOutput]
  );

  res.status(201).json({ problem: ins.rows[0] });
});

// Create Quiz Question
const quizSchema = z.object({
  language: z.enum(['java', 'python', 'c']),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  topic: z.string().trim().min(2).max(120),
  questionType: z.enum(['mcq', 'output_prediction', 'find_error', 'fill_blank']),
  prompt: z.string().min(5),
  codeSnippet: z.string().default(''),
  options: z.array(z.string()).min(2),
  correctAnswer: z.string().min(1),
  explanation: z.string().min(5)
});

router.post('/quizzes', validateBody(quizSchema), async (req, res) => {
  const d = req.body as z.infer<typeof quizSchema>;
  const ins = await db.query<any>(
    `INSERT INTO quiz_questions (language, difficulty, topic, question_type, prompt, code_snippet, options_json, correct_answer, explanation)
     VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9) RETURNING *`,
    [d.language, d.difficulty, d.topic, d.questionType, d.prompt, d.codeSnippet, JSON.stringify(d.options), d.correctAnswer, d.explanation]
  );
  res.status(201).json({ question: ins.rows[0] });
});

export default router;
