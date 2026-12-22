import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from '../app.js';
import { db } from '../db/index.js';
import { runSeed } from '../db/seed.js';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
let apiServer;
let apiBaseUrl = '';
let sandboxProcess;
async function waitForSandbox(url) {
    for (let i = 0; i < 30; i++) {
        try {
            const res = await fetch(`${url}/health`);
            if (res.ok)
                return;
        }
        catch {
            // Wait and retry
        }
        await new Promise((r) => setTimeout(r, 250));
    }
    throw new Error('Sandbox runner failed to become ready in time');
}
describe('CodeMaster Full-Stack API & Sandboxed Execution Tests', () => {
    before(async () => {
        const sandboxPort = '4011';
        process.env.SANDBOX_RUNNER_URL = `http://127.0.0.1:${sandboxPort}`;
        process.env.SANDBOX_SERVICE_TOKEN = 'test-sandbox-token';
        const sandboxEntry = path.resolve(__dirname, '../../../sandbox-runner/dist/index.js');
        sandboxProcess = spawn(process.execPath, [sandboxEntry], {
            cwd: path.resolve(__dirname, '../../../sandbox-runner'),
            env: {
                ...process.env,
                SANDBOX_PORT: sandboxPort,
                SANDBOX_SERVICE_TOKEN: 'test-sandbox-token'
            },
            stdio: ['ignore', 'pipe', 'pipe']
        });
        await waitForSandbox(`http://127.0.0.1:${sandboxPort}`);
        await db.initInMemoryForTest();
        await runSeed();
        const app = createApp();
        await new Promise((resolve) => {
            apiServer = app.listen(0, '127.0.0.1', () => {
                const addr = apiServer.address();
                apiBaseUrl = `http://127.0.0.1:${addr.port}`;
                resolve();
            });
        });
    });
    after(async () => {
        if (apiServer) {
            await new Promise((resolve) => apiServer.close(() => resolve()));
        }
        if (sandboxProcess) {
            sandboxProcess.stdout?.destroy();
            sandboxProcess.stderr?.destroy();
            if (!sandboxProcess.killed)
                sandboxProcess.kill('SIGKILL');
        }
        await db.close();
    });
    it('seeds all 3 courses and all 97 lessons (Java 33, Python 31, C 33)', async () => {
        const statsRes = await fetch(`${apiBaseUrl}/api/public/stats`);
        assert.equal(statsRes.status, 200);
        const stats = (await statsRes.json());
        assert.equal(stats.lessonsCount, 97);
        assert.equal(stats.debuggingCount, 18);
        assert.equal(stats.challengesCount, 13);
        const coursesRes = await fetch(`${apiBaseUrl}/api/courses`);
        const { courses } = (await coursesRes.json());
        assert.equal(courses.length, 3);
        const byLang = Object.fromEntries(courses.map((c) => [c.language, c]));
        assert.equal(byLang.java.totalLessons, 33);
        assert.equal(byLang.python.totalLessons, 31);
        assert.equal(byLang.c.totalLessons, 33);
    });
    it('supports auth registration, login, password reset, and role-based admin guard', async () => {
        // Register student
        const regRes = await fetch(`${apiBaseUrl}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test Learner',
                email: 'learner@test.dev',
                password: 'Password123',
                preferredLanguage: 'java',
                skillLevel: 'beginner'
            })
        });
        assert.equal(regRes.status, 201);
        const regData = (await regRes.json());
        assert.equal(regData.user.role, 'student');
        const studentToken = regData.token;
        // Student blocked from admin analytics
        const forbiddenRes = await fetch(`${apiBaseUrl}/api/admin/analytics`, {
            headers: { Authorization: `Bearer ${studentToken}` }
        });
        assert.equal(forbiddenRes.status, 403);
        // Admin login succeeds on admin analytics
        const adminLoginRes = await fetch(`${apiBaseUrl}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'admin@codemaster.dev', password: 'Admin@123' })
        });
        assert.equal(adminLoginRes.status, 200);
        const adminData = (await adminLoginRes.json());
        const adminAnalyticsRes = await fetch(`${apiBaseUrl}/api/admin/analytics`, {
            headers: { Authorization: `Bearer ${adminData.token}` }
        });
        assert.equal(adminAnalyticsRes.status, 200);
        const analytics = (await adminAnalyticsRes.json());
        assert.equal(analytics.overview.totalLessons, 97);
        // Forgot + Reset password flow
        const forgotRes = await fetch(`${apiBaseUrl}/api/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'learner@test.dev' })
        });
        const forgotData = (await forgotRes.json());
        assert.ok(forgotData.devResetToken);
        const resetRes = await fetch(`${apiBaseUrl}/api/auth/reset-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token: forgotData.devResetToken, newPassword: 'NewPassword123' })
        });
        assert.equal(resetRes.status, 200);
        const loginNewRes = await fetch(`${apiBaseUrl}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'learner@test.dev', password: 'NewPassword123' })
        });
        assert.equal(loginNewRes.status, 200);
    });
    it('executes Python, Java, and C in isolated sandbox and blocks unsafe OS commands', async () => {
        // Python execution
        const pyRes = await fetch(`${apiBaseUrl}/api/execute`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ language: 'python', code: 'print(6 * 7)' })
        });
        const pyData = (await pyRes.json());
        assert.equal(pyData.status, 'Accepted');
        assert.equal(pyData.stdout.trim(), '42');
        // Java execution
        const javaRes = await fetch(`${apiBaseUrl}/api/execute`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                language: 'java',
                code: 'public class Main { public static void main(String[] args) { System.out.println("JavaOK"); } }'
            })
        });
        const javaData = (await javaRes.json());
        assert.equal(javaData.status, 'Accepted');
        assert.equal(javaData.stdout.trim(), 'JavaOK');
        // C execution
        const cRes = await fetch(`${apiBaseUrl}/api/execute`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                language: 'c',
                code: '#include <stdio.h>\nint main(void){ printf("C_OK\\n"); return 0; }'
            })
        });
        const cData = (await cRes.json());
        assert.equal(cData.status, 'Accepted');
        assert.equal(cData.stdout.trim(), 'C_OK');
        // Compilation error separation
        const badJavaRes = await fetch(`${apiBaseUrl}/api/execute`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                language: 'java',
                code: 'public class Main { public static void main(String[] args) { System.out.println("Missing semicolon") } }'
            })
        });
        const badJavaData = (await badJavaRes.json());
        assert.equal(badJavaData.status, 'Compilation Error');
        assert.ok(badJavaData.compileOutput.length > 0);
        // Sandbox security policy enforcement
        const secRes = await fetch(`${apiBaseUrl}/api/execute`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                language: 'python',
                code: 'import subprocess\nsubprocess.run(["echo", "hi"])'
            })
        });
        const secData = (await secRes.json());
        assert.equal(secData.status, 'Security Blocked');
    });
    it('enforces progressive debugging solution unlock & awards XP on passing test cases', async () => {
        const loginRes = await fetch(`${apiBaseUrl}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'student@codemaster.dev', password: 'Student@123' })
        });
        const { token } = (await loginRes.json());
        // Fetch debugging problem before solving (solution should be locked!)
        const probRes = await fetch(`${apiBaseUrl}/api/debugging/python-infinite-while-loop`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const { question } = (await probRes.json());
        assert.equal(question.solutionUnlocked, false);
        assert.equal(question.correctedCode, null);
        // Submit fixed code -> all test cases pass -> solution unlocks + XP awarded!
        const fixRes = await fetch(`${apiBaseUrl}/api/debugging/${question.id}/submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
                code: 'n = int(input())\nout = []\nwhile n > 0:\n    out.append(str(n))\n    n -= 1\nprint(" ".join(out))'
            })
        });
        const fixData = (await fixRes.json());
        assert.equal(fixData.evaluation.overallStatus, 'Accepted');
        assert.equal(fixData.evaluation.passedTests, 2);
        assert.equal(fixData.solutionUnlocked, true);
        assert.ok(fixData.rewards.xpEarned >= 60);
    });
    it('evaluates coding challenge, quiz submission, AI tutor, and global search', async () => {
        const loginRes = await fetch(`${apiBaseUrl}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'student@codemaster.dev', password: 'Student@123' })
        });
        const { token } = (await loginRes.json());
        // Challenge submission
        const probRes = await fetch(`${apiBaseUrl}/api/challenges/fizzbuzz-sequence`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const { problem } = (await probRes.json());
        const subRes = await fetch(`${apiBaseUrl}/api/challenges/${problem.id}/submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
                language: 'python',
                code: 'n = int(input())\nfor i in range(1, n + 1):\n    print("FizzBuzz" if i % 15 == 0 else "Fizz" if i % 3 == 0 else "Buzz" if i % 5 == 0 else i)'
            })
        });
        const subData = (await subRes.json());
        assert.equal(subData.evaluation.overallStatus, 'Accepted');
        assert.equal(subData.evaluation.passedTests, 2);
        // Quiz fetch + submit
        const qRes = await fetch(`${apiBaseUrl}/api/quizzes/questions?language=python&limit=2`);
        const { questions } = (await qRes.json());
        assert.equal(questions.length, 2);
        const qSub = await fetch(`${apiBaseUrl}/api/quizzes/submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
                language: 'python',
                topic: 'Python Check',
                durationSeconds: 30,
                answers: questions.map((q) => ({ questionId: q.id, selectedAnswer: q.options[0] }))
            })
        });
        assert.equal(qSub.status, 200);
        const qReport = (await qSub.json());
        assert.equal(qReport.report.totalQuestions, 2);
        // AI Tutor
        const tutorRes = await fetch(`${apiBaseUrl}/api/tutor/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ prompt: 'Explain pointers in C', language: 'c', level: 'beginner' })
        });
        assert.equal(tutorRes.status, 200);
        const tutorData = (await tutorRes.json());
        assert.ok(tutorData.message.content.toLowerCase().includes('pointer'));
        // Global Search
        const searchRes = await fetch(`${apiBaseUrl}/api/search?q=pointer&language=c`);
        const searchData = (await searchRes.json());
        assert.ok(searchData.lessons.length > 0);
    });
});
