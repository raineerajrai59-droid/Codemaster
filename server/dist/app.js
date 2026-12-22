import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { db } from './db/index.js';
import { generalLimiter } from './middleware/rateLimit.js';
import adminRoutes from './routes/admin.routes.js';
import authRoutes from './routes/auth.routes.js';
import challengesRoutes from './routes/challenges.routes.js';
import coursesRoutes from './routes/courses.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import debuggingRoutes from './routes/debugging.routes.js';
import executionRoutes from './routes/execution.routes.js';
import gamificationRoutes from './routes/gamification.routes.js';
import lessonsRoutes from './routes/lessons.routes.js';
import publicRoutes from './routes/public.routes.js';
import quizzesRoutes from './routes/quizzes.routes.js';
import searchRoutes from './routes/search.routes.js';
import tutorRoutes from './routes/tutor.routes.js';
export function createApp() {
    const app = express();
    app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
    app.use(cors({
        origin: [env.clientUrl, 'http://localhost:5173', 'http://127.0.0.1:5173'],
        credentials: true
    }));
    app.use(express.json({ limit: '512kb' }));
    app.use(cookieParser());
    app.use('/api', generalLimiter);
    app.get('/api/health', async (_req, res) => {
        try {
            await db.query('SELECT 1');
            res.json({
                status: 'ok',
                service: 'codemaster-api',
                database: db.getMode(),
                executionEngine: env.judge0ApiUrl ? 'judge0' : 'sandbox-runner'
            });
        }
        catch {
            res.status(503).json({ status: 'error', database: 'unavailable' });
        }
    });
    app.use('/api/public', publicRoutes);
    app.use('/api/auth', authRoutes);
    app.use('/api/courses', coursesRoutes);
    app.use('/api/lessons', lessonsRoutes);
    app.use('/api/execute', executionRoutes);
    app.use('/api/debugging', debuggingRoutes);
    app.use('/api/challenges', challengesRoutes);
    app.use('/api/quizzes', quizzesRoutes);
    app.use('/api/tutor', tutorRoutes);
    app.use('/api/dashboard', dashboardRoutes);
    app.use('/api/gamification', gamificationRoutes);
    app.use('/api/search', searchRoutes);
    app.use('/api/admin', adminRoutes);
    app.use((err, _req, res, _next) => {
        console.error('[API Error]', err);
        res.status(500).json({ error: 'An unexpected server error occurred.' });
    });
    return app;
}
