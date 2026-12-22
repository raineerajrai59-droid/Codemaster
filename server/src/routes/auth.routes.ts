import crypto from 'node:crypto';
import express from 'express';
import { z } from 'zod';
import { env } from '../config/env.js';
import { db } from '../db/index.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimit.js';
import { validateBody } from '../middleware/validate.js';
import {
  exchangeGoogleCode,
  generateResetToken,
  getGoogleAuthUrl,
  hashPassword,
  hashResetToken,
  isGoogleAuthConfigured,
  signAuthToken,
  verifyPassword
} from '../services/authService.js';
import { getLevelTitle } from '../services/gamificationService.js';

const router = express.Router();

const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(180),
  password: z.string().min(6).max(100),
  preferredLanguage: z.enum(['java', 'python', 'c']).optional().default('python'),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).optional().default('beginner')
});

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1)
});

const profileSchema = z.object({
  name: z.string().trim().min(2).max(100),
  bio: z.string().max(500).optional().default(''),
  preferredLanguage: z.enum(['java', 'python', 'c']),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  dailyGoalMinutes: z.number().int().min(10).max(240),
  avatarColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional()
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(6).max(100)
});

const forgotSchema = z.object({
  email: z.string().trim().email()
});

const resetSchema = z.object({
  token: z.string().min(16),
  newPassword: z.string().min(6).max(100)
});

function setAuthCookie(res: express.Response, token: string): void {
  res.cookie('cm_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

function formatUserResponse(row: {
  id: number;
  name: string;
  email: string;
  role: 'student' | 'admin';
  avatar_color: string;
  bio: string;
  preferred_language: string;
  skill_level: string;
  daily_goal_minutes: number;
  xp: number;
  level: number;
  current_streak: number;
  longest_streak: number;
  total_learning_minutes: number;
  created_at?: string;
}) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    avatarColor: row.avatar_color,
    bio: row.bio,
    preferredLanguage: row.preferred_language,
    skillLevel: row.skill_level,
    dailyGoalMinutes: row.daily_goal_minutes,
    xp: row.xp,
    level: row.level,
    levelTitle: getLevelTitle(row.level),
    currentStreak: row.current_streak,
    longestStreak: row.longest_streak,
    totalLearningMinutes: row.total_learning_minutes,
    createdAt: row.created_at
  };
}

router.get('/providers', (_req, res) => {
  res.json({ googleEnabled: isGoogleAuthConfigured() });
});

router.post('/register', authLimiter, validateBody(registerSchema), async (req, res) => {
  const { name, email, password, preferredLanguage, skillLevel } = req.body as z.infer<typeof registerSchema>;
  const normalizedEmail = email.toLowerCase();

  const existing = await db.query<{ id: number }>('SELECT id FROM users WHERE email = $1', [normalizedEmail]);
  if (existing.rows.length > 0) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }

  const passwordHash = await hashPassword(password);
  const colors = ['#6366f1', '#06b6d4', '#8b5cf6', '#3b82f6', '#10b981'];
  const avatarColor = colors[Math.floor(Math.random() * colors.length)];

  const insertRes = await db.query<any>(
    `INSERT INTO users (name, email, password_hash, role, avatar_color, preferred_language, skill_level, last_active_date)
     VALUES ($1, $2, $3, 'student', $4, $5, $6, CURRENT_DATE)
     RETURNING id, name, email, role, avatar_color, bio, preferred_language, skill_level,
               daily_goal_minutes, xp, level, current_streak, longest_streak, total_learning_minutes, created_at`,
    [name, normalizedEmail, passwordHash, avatarColor, preferredLanguage, skillLevel]
  );

  const user = insertRes.rows[0];
  const token = signAuthToken(user.id, user.role);
  setAuthCookie(res, token);

  res.status(201).json({ token, user: formatUserResponse(user) });
});

router.post('/login', authLimiter, validateBody(loginSchema), async (req, res) => {
  const { email, password } = req.body as z.infer<typeof loginSchema>;
  const normalizedEmail = email.toLowerCase();

  const userRes = await db.query<any>(
    `SELECT id, name, email, password_hash, role, avatar_color, bio, preferred_language,
            skill_level, daily_goal_minutes, xp, level, current_streak, longest_streak,
            total_learning_minutes, is_active, created_at
     FROM users WHERE email = $1`,
    [normalizedEmail]
  );

  const user = userRes.rows[0];
  if (!user || !user.password_hash) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }
  if (!user.is_active) {
    res.status(403).json({ error: 'This account has been deactivated by an administrator.' });
    return;
  }

  const valid = await verifyPassword(password, user.password_hash);
  if (!valid) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const token = signAuthToken(user.id, user.role);
  setAuthCookie(res, token);
  res.json({ token, user: formatUserResponse(user) });
});

router.post('/logout', (_req, res) => {
  res.clearCookie('cm_token');
  res.json({ message: 'Logged out cleanly.' });
});

router.get('/session', optionalAuth, async (req, res) => {
  if (!req.user) {
    res.json({ authenticated: false, user: null });
    return;
  }
  const userRes = await db.query<any>(
    `SELECT id, name, email, role, avatar_color, bio, preferred_language, skill_level,
            daily_goal_minutes, xp, level, current_streak, longest_streak, total_learning_minutes, created_at
     FROM users WHERE id = $1`,
    [req.user.id]
  );
  if (!userRes.rows[0]) {
    res.json({ authenticated: false, user: null });
    return;
  }
  res.json({ authenticated: true, user: formatUserResponse(userRes.rows[0]) });
});

router.get('/me', requireAuth, async (req, res) => {
  const userRes = await db.query<any>(
    `SELECT id, name, email, role, avatar_color, bio, preferred_language, skill_level,
            daily_goal_minutes, xp, level, current_streak, longest_streak, total_learning_minutes, created_at
     FROM users WHERE id = $1`,
    [req.user!.id]
  );
  if (!userRes.rows[0]) {
    res.status(404).json({ error: 'User not found.' });
    return;
  }
  res.json({ user: formatUserResponse(userRes.rows[0]) });
});

router.put('/profile', requireAuth, validateBody(profileSchema), async (req, res) => {
  const { name, bio, preferredLanguage, skillLevel, dailyGoalMinutes, avatarColor } =
    req.body as z.infer<typeof profileSchema>;

  const updated = await db.query<any>(
    `UPDATE users
     SET name = $1,
         bio = $2,
         preferred_language = $3,
         skill_level = $4,
         daily_goal_minutes = $5,
         avatar_color = COALESCE($6, avatar_color),
         updated_at = NOW()
     WHERE id = $7
     RETURNING id, name, email, role, avatar_color, bio, preferred_language, skill_level,
               daily_goal_minutes, xp, level, current_streak, longest_streak, total_learning_minutes, created_at`,
    [name, bio, preferredLanguage, skillLevel, dailyGoalMinutes, avatarColor || null, req.user!.id]
  );

  res.json({ user: formatUserResponse(updated.rows[0]) });
});

router.post('/change-password', requireAuth, validateBody(changePasswordSchema), async (req, res) => {
  const { currentPassword, newPassword } = req.body as z.infer<typeof changePasswordSchema>;
  const userRes = await db.query<{ password_hash: string | null }>(
    'SELECT password_hash FROM users WHERE id = $1',
    [req.user!.id]
  );
  const hash = userRes.rows[0]?.password_hash;
  if (!hash || !(await verifyPassword(currentPassword, hash))) {
    res.status(400).json({ error: 'Current password is incorrect.' });
    return;
  }
  const nextHash = await hashPassword(newPassword);
  await db.query('UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2', [
    nextHash,
    req.user!.id
  ]);
  res.json({ message: 'Password updated successfully.' });
});

router.post('/forgot-password', authLimiter, validateBody(forgotSchema), async (req, res) => {
  const { email } = req.body as z.infer<typeof forgotSchema>;
  const userRes = await db.query<{ id: number }>('SELECT id FROM users WHERE email = $1', [
    email.toLowerCase()
  ]);

  let devResetToken: string | undefined;
  if (userRes.rows[0]) {
    const { rawToken, tokenHash } = generateResetToken();
    await db.query(
      `INSERT INTO password_reset_tokens (user_id, token_hash, expires_at)
       VALUES ($1, $2, NOW() + INTERVAL '30 minutes')`,
      [userRes.rows[0].id, tokenHash]
    );
    if (env.nodeEnv !== 'production') {
      devResetToken = rawToken;
    }
  }

  res.json({
    message: 'If an account matches that email, password reset instructions have been generated.',
    ...(devResetToken ? { devResetToken } : {})
  });
});

router.post('/reset-password', authLimiter, validateBody(resetSchema), async (req, res) => {
  const { token, newPassword } = req.body as z.infer<typeof resetSchema>;
  const tokenHash = hashResetToken(token);

  const tokenRes = await db.query<{ id: number; user_id: number }>(
    `SELECT id, user_id
     FROM password_reset_tokens
     WHERE token_hash = $1 AND used = FALSE AND expires_at > NOW()
     ORDER BY created_at DESC LIMIT 1`,
    [tokenHash]
  );

  const row = tokenRes.rows[0];
  if (!row) {
    res.status(400).json({ error: 'Invalid or expired reset token.' });
    return;
  }

  const nextHash = await hashPassword(newPassword);
  await db.query('UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2', [
    nextHash,
    row.user_id
  ]);
  await db.query('UPDATE password_reset_tokens SET used = TRUE WHERE id = $1', [row.id]);

  res.json({ message: 'Password has been reset cleanly. You may now sign in.' });
});

router.get('/google', (_req, res) => {
  if (!isGoogleAuthConfigured()) {
    res.status(501).json({
      error: 'Google OAuth is not configured. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET on the server.'
    });
    return;
  }
  const state = crypto.randomBytes(16).toString('hex');
  res.cookie('cm_oauth_state', state, { httpOnly: true, sameSite: 'lax', maxAge: 600_000 });
  res.redirect(getGoogleAuthUrl(state));
});

router.get('/google/callback', async (req, res) => {
  const { code, state } = req.query as { code?: string; state?: string };
  if (!code || !state || state !== req.cookies?.cm_oauth_state) {
    res.redirect(`${env.clientUrl}/login?error=google_oauth_invalid`);
    return;
  }

  const profile = await exchangeGoogleCode(code);
  if (!profile) {
    res.redirect(`${env.clientUrl}/login?error=google_oauth_failed`);
    return;
  }

  let userRes = await db.query<{ id: number; role: 'student' | 'admin' }>(
    'SELECT id, role FROM users WHERE google_id = $1 OR email = $2',
    [profile.googleId, profile.email]
  );

  let user = userRes.rows[0];
  if (!user) {
    const inserted = await db.query<{ id: number; role: 'student' | 'admin' }>(
      `INSERT INTO users (name, email, role, auth_provider, google_id, last_active_date)
       VALUES ($1, $2, 'student', 'google', $3, CURRENT_DATE)
       RETURNING id, role`,
      [profile.name, profile.email, profile.googleId]
    );
    user = inserted.rows[0];
  } else {
    await db.query('UPDATE users SET google_id = $1 WHERE id = $2', [profile.googleId, user.id]);
  }

  const token = signAuthToken(user.id, user.role);
  setAuthCookie(res, token);
  res.clearCookie('cm_oauth_state');
  res.redirect(`${env.clientUrl}/dashboard`);
});

export default router;
