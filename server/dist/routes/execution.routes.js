import express from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { optionalAuth } from '../middleware/auth.js';
import { executionLimiter } from '../middleware/rateLimit.js';
import { validateBody } from '../middleware/validate.js';
import { executeSandboxedCode } from '../services/executionService.js';
const router = express.Router();
const executeSchema = z.object({
    language: z.enum(['java', 'python', 'c']),
    code: z.string().min(1).max(65_536),
    stdin: z.string().max(32_768).optional().default('')
});
router.post('/', executionLimiter, optionalAuth, validateBody(executeSchema), async (req, res) => {
    const { language, code, stdin } = req.body;
    try {
        const result = await executeSandboxedCode(language, code, stdin);
        if (req.user) {
            await db.query(`INSERT INTO submissions (user_id, submission_type, language, source_code, status, execution_time_ms, stdout, stderr, compile_output)
         VALUES ($1, 'playground', $2, $3, $4, $5, $6, $7, $8)`, [
                req.user.id,
                language,
                code,
                result.status,
                result.executionTimeMs,
                result.stdout,
                result.stderr,
                result.compileOutput
            ]);
        }
        res.json(result);
    }
    catch (err) {
        res.status(503).json({
            error: err instanceof Error ? err.message : 'Code execution service unavailable.'
        });
    }
});
export default router;
