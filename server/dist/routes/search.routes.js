import express from 'express';
import { KEYWORDS_DICTIONARY } from '../data/curriculum/keywordsDictionary.js';
import { db } from '../db/index.js';
const router = express.Router();
router.get('/', async (req, res) => {
    const rawQ = String(req.query.q || '').trim().toLowerCase();
    const language = String(req.query.language || '').trim().toLowerCase();
    const difficulty = String(req.query.difficulty || '').trim();
    const lessonConds = ['is_published = TRUE'];
    const lessonParams = [];
    if (language && ['java', 'python', 'c'].includes(language)) {
        lessonParams.push(language);
        lessonConds.push(`language = $${lessonParams.length}`);
    }
    if (difficulty && ['Beginner', 'Intermediate', 'Advanced'].includes(difficulty)) {
        lessonParams.push(difficulty);
        lessonConds.push(`difficulty = $${lessonParams.length}`);
    }
    if (rawQ) {
        lessonParams.push(`%${rawQ}%`);
        lessonConds.push(`(LOWER(title) LIKE $${lessonParams.length} OR LOWER(introduction) LIKE $${lessonParams.length})`);
    }
    const lessonsRes = await db.query(`SELECT id, slug, title, language, difficulty, estimated_minutes
     FROM lessons WHERE ${lessonConds.join(' AND ')}
     ORDER BY id ASC LIMIT 12`, lessonParams);
    const debugConds = ['1=1'];
    const debugParams = [];
    if (language && ['java', 'python', 'c'].includes(language)) {
        debugParams.push(language);
        debugConds.push(`language = $${debugParams.length}`);
    }
    if (difficulty && ['Beginner', 'Intermediate', 'Advanced'].includes(difficulty)) {
        debugParams.push(difficulty);
        debugConds.push(`difficulty = $${debugParams.length}`);
    }
    if (rawQ) {
        debugParams.push(`%${rawQ}%`);
        debugConds.push(`(LOWER(title) LIKE $${debugParams.length} OR LOWER(bug_category) LIKE $${debugParams.length})`);
    }
    const debugRes = await db.query(`SELECT id, slug, title, language, difficulty, bug_category
     FROM debugging_questions WHERE ${debugConds.join(' AND ')}
     ORDER BY id ASC LIMIT 8`, debugParams);
    const probConds = ['1=1'];
    const probParams = [];
    if (rawQ) {
        probParams.push(`%${rawQ}%`);
        probConds.push(`(LOWER(title) LIKE $${probParams.length} OR LOWER(category) LIKE $${probParams.length})`);
    }
    const probRes = await db.query(`SELECT id, slug, title, difficulty, category
     FROM coding_problems WHERE ${probConds.join(' AND ')}
     ORDER BY id ASC LIMIT 8`, probParams);
    const matchedKeywords = [];
    if (rawQ) {
        for (const [lang, entries] of Object.entries(KEYWORDS_DICTIONARY)) {
            if (language && ['java', 'python', 'c'].includes(language) && lang !== language)
                continue;
            for (const [kw, info] of Object.entries(entries)) {
                if (kw.toLowerCase().includes(rawQ) || info.meaning.toLowerCase().includes(rawQ)) {
                    matchedKeywords.push({ language: lang, keyword: kw, meaning: info.meaning });
                }
            }
        }
    }
    res.json({
        lessons: lessonsRes.rows,
        debugging: debugRes.rows,
        challenges: probRes.rows,
        keywords: matchedKeywords.slice(0, 6)
    });
});
export default router;
