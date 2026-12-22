import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { db } from '../db/index.js';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: 'student' | 'admin';
  avatarColor: string;
  xp: number;
  level: number;
  currentStreak: number;
  preferredLanguage: string;
  skillLevel: string;
  dailyGoalMinutes: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

interface JwtPayload {
  sub: number;
  role: 'student' | 'admin';
}

function extractToken(req: Request): string | null {
  const cookieToken = req.cookies?.cm_token;
  if (typeof cookieToken === 'string' && cookieToken.length > 0) {
    return cookieToken;
  }
  const authHeader = req.header('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
}

async function resolveUserFromToken(token: string): Promise<AuthUser | null> {
  try {
    const decoded = jwt.verify(token, env.jwtSecret) as unknown as JwtPayload;
    const res = await db.query<{
      id: number;
      name: string;
      email: string;
      role: 'student' | 'admin';
      avatar_color: string;
      xp: number;
      level: number;
      current_streak: number;
      preferred_language: string;
      skill_level: string;
      daily_goal_minutes: number;
      is_active: boolean;
    }>(
      `SELECT id, name, email, role, avatar_color, xp, level, current_streak,
              preferred_language, skill_level, daily_goal_minutes, is_active
       FROM users WHERE id = $1`,
      [decoded.sub]
    );

    const row = res.rows[0];
    if (!row || !row.is_active) return null;

    return {
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role,
      avatarColor: row.avatar_color,
      xp: row.xp,
      level: row.level,
      currentStreak: row.current_streak,
      preferredLanguage: row.preferred_language,
      skillLevel: row.skill_level,
      dailyGoalMinutes: row.daily_goal_minutes
    };
  } catch {
    return null;
  }
}

export async function optionalAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  const token = extractToken(req);
  if (token) {
    const user = await resolveUserFromToken(token);
    if (user) req.user = user;
  }
  next();
}

export async function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  const token = extractToken(req);
  if (!token) {
    res.status(401).json({ error: 'Authentication required. Please log in.' });
    return;
  }
  const user = await resolveUserFromToken(token);
  if (!user) {
    res.status(401).json({ error: 'Invalid or expired session. Please log in again.' });
    return;
  }
  req.user = user;
  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  if (req.user.role !== 'admin') {
    res.status(403).json({ error: 'Administrator privileges required.' });
    return;
  }
  next();
}
