import express from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { recordActivityAndRewards } from '../services/gamificationService.js';
const router = express.Router();
router.get('/questions', optionalAuth, async (req, res) => {
    const { language, difficulty, lessonId, limit } = req.query;
    const conditions = ['1=1'];
    const params = [];
    if (language && ['java', 'python', 'c'].includes(language)) {
        params.push(language);
        conditions.push(`language = $${params.length}`);
    }
    if (difficulty && ['Beginner', 'Intermediate', 'Advanced'].includes(difficulty)) {
        params.push(difficulty);
        conditions.push(`difficulty = $${params.length}`);
    }
    if (lessonId) {
        params.push(Number(lessonId));
        conditions.push(`lesson_id = $${params.length}`);
    }
    const maxRows = Math.min(Math.max(Number(limit) || 10, 1), 30);
    params.push(maxRows);
    const qRes = await db.query(`SELECT id, lesson_id, language, difficulty, topic, question_type, prompt, code_snippet, options_json
     FROM quiz_questions
     WHERE ${conditions.join(' AND ')}
     ORDER BY RANDOM()
     LIMIT $${params.length}`, params);
    res.json({
        questions: qRes.rows.map((q) => ({
            id: q.id,
            lessonId: q.lesson_id,
            language: q.language,
            difficulty: q.difficulty,
            topic: q.topic,
            questionType: q.question_type,
            prompt: q.prompt,
            codeSnippet: q.code_snippet,
            options: q.options_json
        }))
    });
});
const submitQuizSchema = z.object({
    lessonId: z.number().int().positive().nullable().optional(),
    language: z.enum(['java', 'python', 'c']),
    topic: z.string().min(1).max(120),
    durationSeconds: z.number().int().min(0).max(7200).optional().default(0),
    answers: z
        .array(z.object({
        questionId: z.number().int().positive(),
        selectedAnswer: z.string()
    }))
        .min(1)
});
router.post('/submit', requireAuth, validateBody(submitQuizSchema), async (req, res) => {
    const { lessonId, language, topic, durationSeconds, answers } = req.body;
    const ids = answers.map((a) => a.questionId);
    const qRes = await db.query(`SELECT id, topic, prompt, code_snippet, options_json, correct_answer, explanation
     FROM quiz_questions WHERE id = ANY($1::int[])`, [ids]);
    const qMap = new Map(qRes.rows.map((r) => [r.id, r]));
    let correctCount = 0;
    const weakTopicCounts = new Map();
    const reviewed = answers.map((ans) => {
        const q = qMap.get(ans.questionId);
        if (!q) {
            return {
                questionId: ans.questionId,
                correct: false,
                selectedAnswer: ans.selectedAnswer,
                correctAnswer: '',
                explanation: 'Question not found.',
                topic: 'General'
            };
        }
        const isCorrect = ans.selectedAnswer.trim().toLowerCase() === String(q.correct_answer).trim().toLowerCase();
        if (isCorrect) {
            correctCount++;
        }
        else {
            weakTopicCounts.set(q.topic, (weakTopicCounts.get(q.topic) || 0) + 1);
        }
        return {
            questionId: q.id,
            prompt: q.prompt,
            codeSnippet: q.code_snippet,
            topic: q.topic,
            selectedAnswer: ans.selectedAnswer,
            correctAnswer: q.correct_answer,
            correct: isCorrect,
            explanation: q.explanation
        };
    });
    const totalQuestions = answers.length;
    const accuracy = Math.round((correctCount / totalQuestions) * 100);
    const weakTopics = Array.from(weakTopicCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([t]) => t);
    const xpEarned = correctCount * 15 + (accuracy >= 80 ? 30 : 0);
    await db.query(`INSERT INTO quiz_attempts (user_id, lesson_id, language, topic, score, total_questions, accuracy, duration_seconds, weak_topics_json, answers_json)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10::jsonb)`, [
        req.user.id,
        lessonId || null,
        language,
        topic,
        correctCount,
        totalQuestions,
        accuracy,
        durationSeconds,
        JSON.stringify(weakTopics),
        JSON.stringify(reviewed)
    ]);
    const rewards = await recordActivityAndRewards(req.user.id, {
        activityType: 'quiz',
        title: `Completed quiz: ${topic} (${accuracy}%)`,
        language,
        xp: xpEarned,
        minutesSpent: Math.max(2, Math.round(durationSeconds / 60))
    });
    res.json({
        report: {
            score: correctCount,
            totalQuestions,
            incorrectCount: totalQuestions - correctCount,
            accuracy,
            durationSeconds,
            weakTopics,
            reviewed
        },
        rewards
    });
});
router.get('/attempts', requireAuth, async (req, res) => {
    const attempts = await db.query(`SELECT id, language, topic, score, total_questions, accuracy, duration_seconds, weak_topics_json, created_at
     FROM quiz_attempts WHERE user_id = $1 ORDER BY created_at DESC LIMIT 20`, [req.user.id]);
    res.json({
        attempts: attempts.rows.map((a) => ({
            id: a.id,
            language: a.language,
            topic: a.topic,
            score: a.score,
            totalQuestions: a.total_questions,
            accuracy: a.accuracy,
            durationSeconds: a.duration_seconds,
            weakTopics: a.weak_topics_json,
            createdAt: a.created_at
        }))
    });
});
export default router;
