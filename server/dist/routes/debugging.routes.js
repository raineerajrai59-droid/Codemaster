import express from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { executionLimiter } from '../middleware/rateLimit.js';
import { validateBody } from '../middleware/validate.js';
import { evaluateAgainstTestCases, executeSandboxedCode } from '../services/executionService.js';
import { recordActivityAndRewards } from '../services/gamificationService.js';
const router = express.Router();
const codePayloadSchema = z.object({
    code: z.string().min(1).max(65_536)
});
router.get('/', optionalAuth, async (req, res) => {
    const { language, difficulty, category, q } = req.query;
    const conditions = ['1=1'];
    const params = [];
    if (language && ['java', 'python', 'c'].includes(language)) {
        params.push(language);
        conditions.push(`dq.language = $${params.length}`);
    }
    if (difficulty && ['Beginner', 'Intermediate', 'Advanced'].includes(difficulty)) {
        params.push(difficulty);
        conditions.push(`dq.difficulty = $${params.length}`);
    }
    if (category && category !== 'all') {
        params.push(category);
        conditions.push(`dq.bug_category = $${params.length}`);
    }
    if (q && q.trim()) {
        params.push(`%${q.trim().toLowerCase()}%`);
        conditions.push(`(LOWER(dq.title) LIKE $${params.length} OR LOWER(dq.description) LIKE $${params.length})`);
    }
    const resRows = await db.query(`SELECT dq.id, dq.slug, dq.title, dq.language, dq.difficulty, dq.bug_category, dq.description, dq.xp_reward
     FROM debugging_questions dq
     WHERE ${conditions.join(' AND ')}
     ORDER BY dq.id ASC`, params);
    const solvedSet = new Set();
    if (req.user) {
        const subs = await db.query(`SELECT DISTINCT debugging_id FROM submissions
       WHERE user_id = $1 AND submission_type = 'debugging' AND status = 'Accepted' AND debugging_id IS NOT NULL`, [req.user.id]);
        subs.rows.forEach((r) => solvedSet.add(r.debugging_id));
    }
    res.json({
        questions: resRows.rows.map((r) => ({
            id: r.id,
            slug: r.slug,
            title: r.title,
            language: r.language,
            difficulty: r.difficulty,
            bugCategory: r.bug_category,
            description: r.description,
            xpReward: r.xp_reward,
            solved: solvedSet.has(r.id)
        }))
    });
});
router.get('/:slug', optionalAuth, async (req, res) => {
    const qRes = await db.query(`SELECT id, slug, title, language, difficulty, bug_category, description, buggy_code,
            expected_output, hints_json, bug_explanation, corrected_code, xp_reward
     FROM debugging_questions WHERE slug = $1`, [req.params.slug]);
    const q = qRes.rows[0];
    if (!q) {
        res.status(404).json({ error: 'Debugging question not found.' });
        return;
    }
    const tcRes = await db.query(`SELECT id, input_data, expected_output, is_hidden, explanation
     FROM test_cases WHERE debugging_question_id = $1 ORDER BY sort_order ASC`, [q.id]);
    let solved = false;
    let hasAttempted = false;
    let pastSubmissions = [];
    if (req.user) {
        const subRes = await db.query(`SELECT id, status, passed_tests, total_tests, execution_time_ms, created_at, source_code
       FROM submissions
       WHERE user_id = $1 AND submission_type = 'debugging' AND debugging_id = $2
       ORDER BY created_at DESC LIMIT 10`, [req.user.id, q.id]);
        pastSubmissions = subRes.rows;
        hasAttempted = pastSubmissions.length > 0;
        solved = pastSubmissions.some((s) => s.status === 'Accepted');
    }
    res.json({
        question: {
            id: q.id,
            slug: q.slug,
            title: q.title,
            language: q.language,
            difficulty: q.difficulty,
            bugCategory: q.bug_category,
            description: q.description,
            buggyCode: q.buggy_code,
            expectedOutput: q.expected_output,
            hints: q.hints_json,
            xpReward: q.xp_reward,
            solved,
            solutionUnlocked: solved,
            bugExplanation: solved ? q.bug_explanation : null,
            correctedCode: solved ? q.corrected_code : null,
            visibleTestCases: tcRes.rows
                .filter((t) => !t.is_hidden)
                .map((t) => ({
                id: t.id,
                inputData: t.input_data,
                expectedOutput: t.expected_output,
                explanation: t.explanation
            })),
            totalTestCount: tcRes.rows.length,
            hasAttempted,
            submissions: pastSubmissions.map((s) => ({
                id: s.id,
                status: s.status,
                passedTests: s.passed_tests,
                totalTests: s.total_tests,
                executionTimeMs: s.execution_time_ms,
                createdAt: s.created_at
            }))
        }
    });
});
// Run against first visible test case without recording a submission
router.post('/:id/run', executionLimiter, optionalAuth, validateBody(codePayloadSchema), async (req, res) => {
    const id = Number(req.params.id);
    const qRes = await db.query('SELECT language FROM debugging_questions WHERE id = $1', [id]);
    const q = qRes.rows[0];
    if (!q) {
        res.status(404).json({ error: 'Debugging question not found.' });
        return;
    }
    const tcRes = await db.query(`SELECT input_data, expected_output FROM test_cases
     WHERE debugging_question_id = $1 AND is_hidden = FALSE ORDER BY sort_order ASC LIMIT 1`, [id]);
    const sampleInput = tcRes.rows[0]?.input_data ?? '';
    const sampleExpected = tcRes.rows[0]?.expected_output ?? '';
    const runResult = await executeSandboxedCode(q.language, req.body.code, sampleInput);
    res.json({
        ...runResult,
        sampleInput,
        sampleExpected
    });
});
// Evaluate against ALL test cases and persist submission
router.post('/:id/submit', executionLimiter, requireAuth, validateBody(codePayloadSchema), async (req, res) => {
    const id = Number(req.params.id);
    const qRes = await db.query(`SELECT id, title, language, xp_reward, bug_explanation, corrected_code
     FROM debugging_questions WHERE id = $1`, [id]);
    const q = qRes.rows[0];
    if (!q) {
        res.status(404).json({ error: 'Debugging question not found.' });
        return;
    }
    const tcRes = await db.query(`SELECT id, input_data, expected_output, is_hidden, explanation
     FROM test_cases WHERE debugging_question_id = $1 ORDER BY sort_order ASC`, [id]);
    const testCases = tcRes.rows.map((t) => ({
        id: t.id,
        inputData: t.input_data,
        expectedOutput: t.expected_output,
        isHidden: t.is_hidden,
        explanation: t.explanation
    }));
    const evalSummary = await evaluateAgainstTestCases(q.language, req.body.code, testCases);
    const alreadySolved = await db.query(`SELECT id FROM submissions
     WHERE user_id = $1 AND submission_type = 'debugging' AND debugging_id = $2 AND status = 'Accepted' LIMIT 1`, [req.user.id, id]);
    const isFirstAccept = evalSummary.overallStatus === 'Accepted' && alreadySolved.rows.length === 0;
    const xpAwarded = isFirstAccept ? q.xp_reward : 0;
    await db.query(`INSERT INTO submissions (
      user_id, submission_type, debugging_id, language, source_code, status,
      passed_tests, total_tests, execution_time_ms, stdout, stderr, compile_output, xp_awarded
    ) VALUES ($1, 'debugging', $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`, [
        req.user.id,
        id,
        q.language,
        req.body.code,
        evalSummary.overallStatus,
        evalSummary.passedTests,
        evalSummary.totalTests,
        evalSummary.executionTimeMs,
        evalSummary.stdout,
        evalSummary.stderr,
        evalSummary.compileOutput,
        xpAwarded
    ]);
    let rewards = null;
    if (isFirstAccept) {
        rewards = await recordActivityAndRewards(req.user.id, {
            activityType: 'debugging',
            title: `Fixed debugging challenge: ${q.title}`,
            language: q.language,
            xp: xpAwarded,
            minutesSpent: 10
        });
    }
    res.json({
        evaluation: evalSummary,
        rewards,
        solutionUnlocked: evalSummary.overallStatus === 'Accepted',
        ...(evalSummary.overallStatus === 'Accepted'
            ? { bugExplanation: q.bug_explanation, correctedCode: q.corrected_code }
            : {})
    });
});
// Explicit reveal endpoint after user attempts or requests solution
router.post('/:id/reveal', requireAuth, async (req, res) => {
    const id = Number(req.params.id);
    const qRes = await db.query('SELECT bug_explanation, corrected_code FROM debugging_questions WHERE id = $1', [id]);
    const q = qRes.rows[0];
    if (!q) {
        res.status(404).json({ error: 'Debugging question not found.' });
        return;
    }
    res.json({
        bugExplanation: q.bug_explanation,
        correctedCode: q.corrected_code
    });
});
export default router;
