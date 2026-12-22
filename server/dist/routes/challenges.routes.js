import express from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { executionLimiter } from '../middleware/rateLimit.js';
import { validateBody } from '../middleware/validate.js';
import { evaluateAgainstTestCases, executeSandboxedCode } from '../services/executionService.js';
import { recordActivityAndRewards } from '../services/gamificationService.js';
const router = express.Router();
const submitSchema = z.object({
    language: z.enum(['java', 'python', 'c']),
    code: z.string().min(1).max(65_536)
});
router.get('/', optionalAuth, async (req, res) => {
    const { difficulty, category, q } = req.query;
    const conditions = ['1=1'];
    const params = [];
    if (difficulty && ['Easy', 'Medium', 'Hard'].includes(difficulty)) {
        params.push(difficulty);
        conditions.push(`difficulty = $${params.length}`);
    }
    if (category && category !== 'all') {
        params.push(category);
        conditions.push(`category = $${params.length}`);
    }
    if (q && q.trim()) {
        params.push(`%${q.trim().toLowerCase()}%`);
        conditions.push(`(LOWER(title) LIKE $${params.length} OR LOWER(description) LIKE $${params.length})`);
    }
    const probsRes = await db.query(`SELECT id, slug, title, difficulty, category, xp_reward, supported_languages_json
     FROM coding_problems
     WHERE ${conditions.join(' AND ')}
     ORDER BY id ASC`, params);
    const solvedSet = new Set();
    if (req.user) {
        const subs = await db.query(`SELECT DISTINCT problem_id FROM submissions
       WHERE user_id = $1 AND submission_type = 'challenge' AND status = 'Accepted' AND problem_id IS NOT NULL`, [req.user.id]);
        subs.rows.forEach((r) => solvedSet.add(r.problem_id));
    }
    res.json({
        problems: probsRes.rows.map((p) => ({
            id: p.id,
            slug: p.slug,
            title: p.title,
            difficulty: p.difficulty,
            category: p.category,
            xpReward: p.xp_reward,
            supportedLanguages: p.supported_languages_json,
            solved: solvedSet.has(p.id)
        }))
    });
});
router.get('/:slug', optionalAuth, async (req, res) => {
    const pRes = await db.query('SELECT * FROM coding_problems WHERE slug = $1', [req.params.slug]);
    const p = pRes.rows[0];
    if (!p) {
        res.status(404).json({ error: 'Coding challenge not found.' });
        return;
    }
    const tcRes = await db.query(`SELECT id, input_data, expected_output, is_hidden, explanation
     FROM test_cases WHERE coding_problem_id = $1 ORDER BY sort_order ASC`, [p.id]);
    let submissions = [];
    let solved = false;
    if (req.user) {
        const subRes = await db.query(`SELECT id, language, status, passed_tests, total_tests, execution_time_ms, xp_awarded, created_at
       FROM submissions
       WHERE user_id = $1 AND submission_type = 'challenge' AND problem_id = $2
       ORDER BY created_at DESC LIMIT 15`, [req.user.id, p.id]);
        submissions = subRes.rows;
        solved = submissions.some((s) => s.status === 'Accepted');
    }
    res.json({
        problem: {
            id: p.id,
            slug: p.slug,
            title: p.title,
            difficulty: p.difficulty,
            category: p.category,
            description: p.description,
            constraints: p.constraints_json,
            examples: p.examples_json,
            starterCode: p.starter_code_json,
            supportedLanguages: p.supported_languages_json,
            xpReward: p.xp_reward,
            solved,
            visibleTestCases: tcRes.rows
                .filter((t) => !t.is_hidden)
                .map((t) => ({
                id: t.id,
                inputData: t.input_data,
                expectedOutput: t.expected_output,
                explanation: t.explanation
            })),
            totalTestCount: tcRes.rows.length,
            submissions: submissions.map((s) => ({
                id: s.id,
                language: s.language,
                status: s.status,
                passedTests: s.passed_tests,
                totalTests: s.total_tests,
                executionTimeMs: s.execution_time_ms,
                xpAwarded: s.xp_awarded,
                createdAt: s.created_at
            }))
        }
    });
});
router.post('/:id/run', executionLimiter, optionalAuth, validateBody(submitSchema), async (req, res) => {
    const id = Number(req.params.id);
    const { language, code } = req.body;
    const tcRes = await db.query(`SELECT id, input_data, expected_output, is_hidden, explanation
     FROM test_cases WHERE coding_problem_id = $1 AND is_hidden = FALSE ORDER BY sort_order ASC`, [id]);
    if (tcRes.rows.length === 0) {
        const single = await executeSandboxedCode(language, code, '');
        res.json({ evaluation: { overallStatus: single.status, ...single, results: [] } });
        return;
    }
    const evaluation = await evaluateAgainstTestCases(language, code, tcRes.rows.map((t) => ({
        id: t.id,
        inputData: t.input_data,
        expectedOutput: t.expected_output,
        isHidden: false,
        explanation: t.explanation
    })));
    res.json({ evaluation });
});
router.post('/:id/submit', executionLimiter, requireAuth, validateBody(submitSchema), async (req, res) => {
    const id = Number(req.params.id);
    const { language, code } = req.body;
    const pRes = await db.query('SELECT id, title, xp_reward FROM coding_problems WHERE id = $1', [id]);
    const prob = pRes.rows[0];
    if (!prob) {
        res.status(404).json({ error: 'Coding problem not found.' });
        return;
    }
    const tcRes = await db.query(`SELECT id, input_data, expected_output, is_hidden, explanation
     FROM test_cases WHERE coding_problem_id = $1 ORDER BY sort_order ASC`, [id]);
    const evaluation = await evaluateAgainstTestCases(language, code, tcRes.rows.map((t) => ({
        id: t.id,
        inputData: t.input_data,
        expectedOutput: t.expected_output,
        isHidden: t.is_hidden,
        explanation: t.explanation
    })));
    const alreadySolved = await db.query(`SELECT id FROM submissions
     WHERE user_id = $1 AND submission_type = 'challenge' AND problem_id = $2 AND status = 'Accepted' LIMIT 1`, [req.user.id, id]);
    const isFirstAccept = evaluation.overallStatus === 'Accepted' && alreadySolved.rows.length === 0;
    const xpAwarded = isFirstAccept ? prob.xp_reward : 0;
    const subInsert = await db.query(`INSERT INTO submissions (
      user_id, submission_type, problem_id, language, source_code, status,
      passed_tests, total_tests, execution_time_ms, stdout, stderr, compile_output, xp_awarded
    ) VALUES ($1, 'challenge', $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
    RETURNING id, created_at`, [
        req.user.id,
        id,
        language,
        code,
        evaluation.overallStatus,
        evaluation.passedTests,
        evaluation.totalTests,
        evaluation.executionTimeMs,
        evaluation.stdout,
        evaluation.stderr,
        evaluation.compileOutput,
        xpAwarded
    ]);
    let rewards = null;
    if (isFirstAccept) {
        rewards = await recordActivityAndRewards(req.user.id, {
            activityType: 'challenge',
            title: `Solved coding challenge: ${prob.title}`,
            language,
            xp: xpAwarded,
            minutesSpent: 15
        });
    }
    res.json({
        evaluation,
        rewards,
        submission: {
            id: subInsert.rows[0].id,
            language,
            status: evaluation.overallStatus,
            passedTests: evaluation.passedTests,
            totalTests: evaluation.totalTests,
            executionTimeMs: evaluation.executionTimeMs,
            xpAwarded,
            createdAt: subInsert.rows[0].created_at
        }
    });
});
export default router;
