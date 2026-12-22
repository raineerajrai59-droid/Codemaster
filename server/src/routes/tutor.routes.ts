import express from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { requireAuth } from '../middleware/auth.js';
import { tutorLimiter } from '../middleware/rateLimit.js';
import { validateBody } from '../middleware/validate.js';
import { generateTutorReply } from '../services/aiTutorService.js';

const router = express.Router();

const chatSchema = z.object({
  prompt: z.string().trim().min(1).max(3000),
  language: z.enum(['java', 'python', 'c']).optional(),
  level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  code: z.string().max(16000).optional(),
  errorOutput: z.string().max(6000).optional()
});

router.get('/history', requireAuth, async (req, res) => {
  const rows = await db.query<{
    id: number;
    role: 'user' | 'assistant';
    content: string;
    language: string | null;
    code_context: string;
    created_at: string;
  }>(
    `SELECT id, role, content, language, code_context, created_at
     FROM tutor_messages WHERE user_id = $1 ORDER BY id ASC LIMIT 60`,
    [req.user!.id]
  );

  res.json({
    messages: rows.rows.map((r) => ({
      id: r.id,
      role: r.role,
      content: r.content,
      language: r.language,
      codeContext: r.code_context,
      createdAt: r.created_at
    }))
  });
});

router.post('/chat', requireAuth, tutorLimiter, validateBody(chatSchema), async (req, res) => {
  const { prompt, language, level, code, errorOutput } = req.body as z.infer<typeof chatSchema>;

  const recentRes = await db.query<{ role: 'user' | 'assistant'; content: string }>(
    `SELECT role, content FROM tutor_messages WHERE user_id = $1 ORDER BY id DESC LIMIT 8`,
    [req.user!.id]
  );
  const history = recentRes.rows.reverse();

  await db.query(
    `INSERT INTO tutor_messages (user_id, role, content, language, code_context)
     VALUES ($1, 'user', $2, $3, $4)`,
    [req.user!.id, prompt, language || null, code || '']
  );

  const aiResult = await generateTutorReply({
    prompt,
    language: language || (req.user!.preferredLanguage as 'java' | 'python' | 'c'),
    level: level || (req.user!.skillLevel as 'beginner' | 'intermediate' | 'advanced'),
    code,
    errorOutput,
    history
  });

  const savedReply = await db.query<{ id: number; created_at: string }>(
    `INSERT INTO tutor_messages (user_id, role, content, language)
     VALUES ($1, 'assistant', $2, $3) RETURNING id, created_at`,
    [req.user!.id, aiResult.reply, language || null]
  );

  res.json({
    message: {
      id: savedReply.rows[0].id,
      role: 'assistant',
      content: aiResult.reply,
      language: language || null,
      provider: aiResult.provider,
      createdAt: savedReply.rows[0].created_at
    }
  });
});

router.delete('/clear', requireAuth, async (req, res) => {
  await db.query('DELETE FROM tutor_messages WHERE user_id = $1', [req.user!.id]);
  res.json({ cleared: true });
});

export default router;
