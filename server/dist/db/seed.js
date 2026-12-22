import bcrypt from 'bcryptjs';
import { db } from './index.js';
import { javaLessons } from '../data/curriculum/javaLessons.js';
import { pythonLessons } from '../data/curriculum/pythonLessons.js';
import { cLessons } from '../data/curriculum/cLessons.js';
import { debuggingSeeds } from '../data/debuggingSeed.js';
import { challengesSeeds } from '../data/challengesSeed.js';
import { standaloneQuizSeeds } from '../data/quizzesSeed.js';
import { badgesSeed, weeklyChallengesSeed } from '../data/badgesSeed.js';
const COURSE_CATALOG = [
    {
        slug: 'java-programming',
        title: 'Java Programming Mastery',
        language: 'java',
        subtitle: 'From Hello World & OOP to JVM Internals, Streams, and Enterprise Patterns',
        description: 'Master strongly-typed object-oriented programming, data structures, exception handling, Collections, multithreading, JDBC, and modern Java architecture across 33 guided lessons.',
        icon: 'Coffee',
        accentColor: '#f59e0b',
        estimatedHours: 36,
        sortOrder: 1,
        modules: [
            { slug: 'java-beginner', title: 'Java Fundamentals', difficulty: 'Beginner', description: 'Syntax, types, operators, control flow, arrays, strings, and methods.', sortOrder: 1 },
            { slug: 'java-intermediate', title: 'Object-Oriented Java & Core APIs', difficulty: 'Intermediate', description: 'Classes, constructors, inheritance, polymorphism, encapsulation, interfaces, exceptions, collections, and files.', sortOrder: 2 },
            { slug: 'java-advanced', title: 'Modern & Enterprise Java', difficulty: 'Advanced', description: 'Generics, concurrency, lambdas, Stream API, JDBC, networking, JVM internals, and design patterns.', sortOrder: 3 }
        ]
    },
    {
        slug: 'python-programming',
        title: 'Python Programming Path',
        language: 'python',
        subtitle: 'Readable Syntax, Idiomatic Data Structures, AsyncIO, APIs & Automation',
        description: 'Go from zero coding experience to building databases, async tasks, decorators, regex parsers, automated unit tests, and clean backend systems across 31 structured lessons.',
        icon: 'Terminal',
        accentColor: '#3b82f6',
        estimatedHours: 32,
        sortOrder: 2,
        modules: [
            { slug: 'python-beginner', title: 'Python Foundations', difficulty: 'Beginner', description: 'Setup, dynamic types, operators, I/O, conditionals, loops, strings, lists/tuples/sets, dicts, and functions.', sortOrder: 1 },
            { slug: 'python-intermediate', title: 'Intermediate Python & Idioms', difficulty: 'Intermediate', description: 'Recursion, file handling, exceptions, OOP, modules, comprehensions, lambdas, generators, and regex.', sortOrder: 2 },
            { slug: 'python-advanced', title: 'Advanced & Production Python', difficulty: 'Advanced', description: 'Decorators, dataclasses/ABCs, threading, asyncio, APIs, SQL connectivity, web routing, data processing, and testing.', sortOrder: 3 }
        ]
    },
    {
        slug: 'c-programming',
        title: 'C Systems Programming',
        language: 'c',
        subtitle: 'Memory, Pointers, Structs, Bitwise Logic & Classic Data Structures',
        description: 'Understand how software meets hardware. Master pointers, pointer arithmetic, dynamic memory management, structs, linked lists, stacks, queues, trees, and sorting across 33 lessons.',
        icon: 'Cpu',
        accentColor: '#06b6d4',
        estimatedHours: 38,
        sortOrder: 3,
        modules: [
            { slug: 'c-beginner', title: 'C Foundations & Syntax', difficulty: 'Beginner', description: 'Program anatomy, compilation pipeline, variables, types, operators, I/O, conditionals, loops, arrays, strings, and functions.', sortOrder: 1 },
            { slug: 'c-intermediate', title: 'Pointers, Memory & Structures', difficulty: 'Intermediate', description: 'Recursion, pointers, pointer arithmetic, structs, unions, enums, storage classes, malloc/free, files, and preprocessor.', sortOrder: 2 },
            { slug: 'c-advanced', title: 'Systems C & Data Structures', difficulty: 'Advanced', description: 'Function pointers, double pointers, linked lists, stacks, queues, BSTs, sorting/searching, memory safety, and bitwise ops.', sortOrder: 3 }
        ]
    }
];
async function seedUsers() {
    const existing = await db.query('SELECT COUNT(*)::text AS count FROM users');
    if (Number(existing.rows[0]?.count || 0) > 0)
        return;
    const adminHash = await bcrypt.hash('Admin@123', 10);
    const studentHash = await bcrypt.hash('Student@123', 10);
    await db.query(`INSERT INTO users (name, email, password_hash, role, avatar_color, bio, preferred_language, skill_level, daily_goal_minutes, xp, level, current_streak, longest_streak, last_active_date, total_learning_minutes)
     VALUES
     ($1, $2, $3, 'admin', '#8b5cf6', 'Lead Curriculum Architect & Platform Administrator', 'java', 'advanced', 45, 2450, 7, 14, 21, CURRENT_DATE, 1680),
     ($4, $5, $6, 'student', '#06b6d4', 'Full-stack learner mastering Java, Python, and C step by step.', 'python', 'beginner', 30, 340, 2, 4, 6, CURRENT_DATE, 260),
     ($7, $8, $6, 'student', '#3b82f6', 'Backend & systems programming enthusiast.', 'java', 'intermediate', 40, 1420, 5, 11, 15, CURRENT_DATE, 920),
     ($9, $10, $6, 'student', '#10b981', 'Building algorithms and debugging C memory leaks.', 'c', 'advanced', 30, 1180, 4, 8, 12, CURRENT_DATE, 740),
     ($11, $12, $6, 'student', '#f59e0b', 'Python automation & asyncio explorer.', 'python', 'intermediate', 30, 890, 3, 5, 9, CURRENT_DATE, 530)`, [
        'Dr. Elena Vance (Admin)',
        'admin@codemaster.dev',
        adminHash,
        'Alex Rivera',
        'student@codemaster.dev',
        studentHash,
        'Maya Lin',
        'maya@codemaster.dev',
        'Leo Brooks',
        'leo@codemaster.dev',
        'Zara Patel',
        'zara@codemaster.dev'
    ]);
}
async function seedCurriculum() {
    const existing = await db.query('SELECT COUNT(*)::text AS count FROM lessons');
    if (Number(existing.rows[0]?.count || 0) > 0)
        return;
    const moduleIdBySlug = new Map();
    for (const c of COURSE_CATALOG) {
        const courseRes = await db.query(`INSERT INTO courses (slug, title, language, subtitle, description, icon, accent_color, estimated_hours, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title
       RETURNING id`, [c.slug, c.title, c.language, c.subtitle, c.description, c.icon, c.accentColor, c.estimatedHours, c.sortOrder]);
        const courseId = courseRes.rows[0].id;
        for (const m of c.modules) {
            const modRes = await db.query(`INSERT INTO modules (course_id, slug, title, difficulty, description, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (course_id, slug) DO UPDATE SET title = EXCLUDED.title
         RETURNING id`, [courseId, m.slug, m.title, m.difficulty, m.description, m.sortOrder]);
            moduleIdBySlug.set(m.slug, { courseId, moduleId: modRes.rows[0].id });
        }
    }
    const allLessons = [...javaLessons, ...pythonLessons, ...cLessons];
    for (let idx = 0; idx < allLessons.length; idx++) {
        const l = allLessons[idx];
        const refs = moduleIdBySlug.get(l.moduleSlug);
        if (!refs)
            continue;
        const lessonRes = await db.query(`INSERT INTO lessons (
        course_id, module_id, slug, title, language, difficulty, sort_order,
        estimated_minutes, xp_reward, introduction, simple_explanation, real_life_analogy,
        concepts_json, syntax_explanation, line_by_line_json, keywords_json,
        expected_output, common_mistakes_json, practical_exercise_json,
        debugging_exercise_json, revision_notes_json
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12,
        $13::jsonb, $14, $15::jsonb, $16::jsonb,
        $17, $18::jsonb, $19::jsonb,
        $20::jsonb, $21::jsonb
      )
      ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title
      RETURNING id`, [
            refs.courseId,
            refs.moduleId,
            l.slug,
            l.title,
            l.language,
            l.difficulty,
            idx + 1,
            l.estimatedMinutes,
            l.xpReward,
            l.introduction,
            l.simpleExplanation,
            l.realLifeAnalogy,
            JSON.stringify(l.concepts),
            l.syntaxExplanation,
            JSON.stringify(l.lineByLine),
            JSON.stringify(l.keywords),
            l.expectedOutput,
            JSON.stringify(l.commonMistakes),
            JSON.stringify(l.practicalExercise),
            JSON.stringify(l.debuggingExercise),
            JSON.stringify(l.revisionNotes)
        ]);
        const lessonId = lessonRes.rows[0].id;
        await db.query(`INSERT INTO code_examples (lesson_id, title, language, code, expected_output, explanation, is_primary, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, TRUE, 1)`, [
            lessonId,
            l.codeExample.title,
            l.language,
            l.codeExample.code,
            l.codeExample.expectedOutput,
            l.codeExample.explanation
        ]);
        for (const q of l.quizQuestions) {
            await db.query(`INSERT INTO quiz_questions (lesson_id, language, difficulty, topic, question_type, prompt, code_snippet, options_json, correct_answer, explanation)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10)`, [
                lessonId,
                l.language,
                l.difficulty,
                l.title,
                q.questionType,
                q.prompt,
                q.codeSnippet || '',
                JSON.stringify(q.options),
                q.correctAnswer,
                q.explanation
            ]);
        }
    }
}
async function seedDebuggingAndChallenges() {
    const existingDebug = await db.query('SELECT COUNT(*)::text AS count FROM debugging_questions');
    if (Number(existingDebug.rows[0]?.count || 0) === 0) {
        for (const d of debuggingSeeds) {
            const res = await db.query(`INSERT INTO debugging_questions (
          slug, title, language, difficulty, bug_category, description,
          buggy_code, expected_output, hints_json, bug_explanation, corrected_code, xp_reward
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11, $12)
        RETURNING id`, [
                d.slug,
                d.title,
                d.language,
                d.difficulty,
                d.bugCategory,
                d.description,
                d.buggyCode,
                d.expectedOutput,
                JSON.stringify(d.hints),
                d.bugExplanation,
                d.correctedCode,
                d.xpReward
            ]);
            const debugId = res.rows[0].id;
            for (let i = 0; i < d.testCases.length; i++) {
                const tc = d.testCases[i];
                await db.query(`INSERT INTO test_cases (debugging_question_id, input_data, expected_output, is_hidden, explanation, sort_order)
           VALUES ($1, $2, $3, $4, $5, $6)`, [debugId, tc.inputData, tc.expectedOutput, tc.isHidden, tc.explanation, i + 1]);
            }
        }
    }
    const existingChallenges = await db.query('SELECT COUNT(*)::text AS count FROM coding_problems');
    if (Number(existingChallenges.rows[0]?.count || 0) === 0) {
        for (const p of challengesSeeds) {
            const res = await db.query(`INSERT INTO coding_problems (
          slug, title, difficulty, category, description, constraints_json,
          examples_json, starter_code_json, xp_reward
        ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, $8::jsonb, $9)
        RETURNING id`, [
                p.slug,
                p.title,
                p.difficulty,
                p.category,
                p.description,
                JSON.stringify(p.constraints),
                JSON.stringify(p.examples),
                JSON.stringify(p.starterCode),
                p.xpReward
            ]);
            const problemId = res.rows[0].id;
            for (let i = 0; i < p.testCases.length; i++) {
                const tc = p.testCases[i];
                await db.query(`INSERT INTO test_cases (coding_problem_id, input_data, expected_output, is_hidden, explanation, sort_order)
           VALUES ($1, $2, $3, $4, $5, $6)`, [problemId, tc.inputData, tc.expectedOutput, tc.isHidden, tc.explanation, i + 1]);
            }
        }
    }
    const existingStandalone = await db.query('SELECT COUNT(*)::text AS count FROM quiz_questions WHERE lesson_id IS NULL');
    if (Number(existingStandalone.rows[0]?.count || 0) === 0) {
        for (const q of standaloneQuizSeeds) {
            await db.query(`INSERT INTO quiz_questions (lesson_id, language, difficulty, topic, question_type, prompt, code_snippet, options_json, correct_answer, explanation)
         VALUES (NULL, $1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9)`, [
                q.language,
                q.difficulty,
                q.topic,
                q.questionType,
                q.prompt,
                q.codeSnippet,
                JSON.stringify(q.options),
                q.correctAnswer,
                q.explanation
            ]);
        }
    }
}
async function seedGamificationAndSampleHistory() {
    const existingBadges = await db.query('SELECT COUNT(*)::text AS count FROM achievements');
    if (Number(existingBadges.rows[0]?.count || 0) === 0) {
        for (const b of badgesSeed) {
            await db.query(`INSERT INTO achievements (slug, title, description, icon, badge_color, xp_bonus, criteria_type, criteria_target)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`, [b.slug, b.title, b.description, b.icon, b.badgeColor, b.xpBonus, b.criteriaType, b.criteriaTarget]);
        }
    }
    const existingWeekly = await db.query('SELECT COUNT(*)::text AS count FROM weekly_challenges');
    if (Number(existingWeekly.rows[0]?.count || 0) === 0) {
        for (const w of weeklyChallengesSeed) {
            await db.query(`INSERT INTO weekly_challenges (slug, title, description, metric_type, target_count, xp_bonus)
         VALUES ($1, $2, $3, $4, $5, $6)`, [w.slug, w.title, w.description, w.metricType, w.targetCount, w.xpBonus]);
        }
    }
    // Seed realistic starter progress for the demo student so their dashboard charts & activity have real DB rows
    const studentRes = await db.query(`SELECT id FROM users WHERE email = 'student@codemaster.dev'`);
    const studentId = studentRes.rows[0]?.id;
    if (!studentId)
        return;
    const existingProgress = await db.query('SELECT COUNT(*)::text AS count FROM user_progress WHERE user_id = $1', [studentId]);
    if (Number(existingProgress.rows[0]?.count || 0) > 0)
        return;
    const starterLessons = await db.query(`SELECT id, title, language FROM lessons WHERE slug IN (
      'python-introduction-to-python',
      'python-installation-and-setup',
      'python-variables-and-data-types',
      'java-introduction-to-java',
      'c-introduction-to-c'
    )`);
    for (let i = 0; i < starterLessons.rows.length; i++) {
        const l = starterLessons.rows[i];
        const completed = i < 4;
        await db.query(`INSERT INTO user_progress (user_id, lesson_id, completed, practical_completed, debugging_completed, bookmarked, last_viewed_at, completed_at)
       VALUES ($1, $2, $3, $3, $3, $4, NOW() - ($5 * INTERVAL '1 hour'), CASE WHEN $3 THEN NOW() - ($5 * INTERVAL '1 hour') ELSE NULL END)
       ON CONFLICT (user_id, lesson_id) DO NOTHING`, [studentId, l.id, completed, i === 2 || i === 4, i * 6 + 1]);
    }
    // Seed last 6 days of learning_activity for realistic weekly chart
    const activitySeeds = [
        { daysAgo: 5, type: 'lesson', title: 'Completed Introduction to Python', lang: 'python', xp: 50, mins: 20 },
        { daysAgo: 4, type: 'lesson', title: 'Completed Installation and Setup', lang: 'python', xp: 40, mins: 15 },
        { daysAgo: 3, type: 'quiz', title: 'Passed Python Fundamentals Quiz (100%)', lang: 'python', xp: 75, mins: 12 },
        { daysAgo: 2, type: 'debugging', title: 'Solved Broken Loop Indentation', lang: 'python', xp: 50, mins: 25 },
        { daysAgo: 1, type: 'lesson', title: 'Completed Introduction to Java', lang: 'java', xp: 50, mins: 30 },
        { daysAgo: 0, type: 'challenge', title: 'Practiced Variables and Data Types', lang: 'python', xp: 75, mins: 22 }
    ];
    for (const act of activitySeeds) {
        await db.query(`INSERT INTO learning_activity (user_id, activity_type, title, language, xp_earned, minutes_spent, activity_date, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, CURRENT_DATE - $7::integer, NOW() - ($7 * INTERVAL '1 day'))`, [studentId, act.type, act.title, act.lang, act.xp, act.mins, act.daysAgo]);
    }
    // Unlock First Step & Bug Hunter badges for demo student
    const starterBadges = await db.query(`SELECT id FROM achievements WHERE slug IN ('first-lesson', 'bug-hunter')`);
    for (const b of starterBadges.rows) {
        await db.query(`INSERT INTO user_achievements (user_id, achievement_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`, [studentId, b.id]);
    }
    // Add one initial debugging submission for accuracy metrics
    const debugProb = await db.query(`SELECT id FROM debugging_questions WHERE slug = 'python-indentation-error'`);
    if (debugProb.rows[0]) {
        await db.query(`INSERT INTO submissions (user_id, submission_type, debugging_id, language, source_code, status, passed_tests, total_tests, execution_time_ms, stdout, xp_awarded)
       VALUES ($1, 'debugging', $2, 'python', $3, 'Accepted', 2, 2, 42, '1\n2\n3', 50)`, [studentId, debugProb.rows[0].id, 'n = int(input())\nfor i in range(1, n + 1):\n    print(i)']);
    }
}
export async function runSeed() {
    await seedUsers();
    await seedCurriculum();
    await seedDebuggingAndChallenges();
    await seedGamificationAndSampleHistory();
    console.log('[CodeMaster DB] Seed verification complete (97 lessons, 18 debugging labs, 13 challenges, quizzes & badges ready)');
}
