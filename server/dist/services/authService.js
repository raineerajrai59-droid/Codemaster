import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
export async function hashPassword(password) {
    return bcrypt.hash(password, 10);
}
export async function verifyPassword(password, hash) {
    return bcrypt.compare(password, hash);
}
export function signAuthToken(userId, role) {
    return jwt.sign({ sub: userId, role }, env.jwtSecret, {
        expiresIn: env.jwtExpiresIn
    });
}
export function generateResetToken() {
    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    return { rawToken, tokenHash };
}
export function hashResetToken(rawToken) {
    return crypto.createHash('sha256').update(rawToken).digest('hex');
}
export function isGoogleAuthConfigured() {
    return Boolean(env.googleClientId && env.googleClientSecret);
}
export function getGoogleAuthUrl(state) {
    const params = new URLSearchParams({
        client_id: env.googleClientId,
        redirect_uri: env.googleRedirectUri,
        response_type: 'code',
        scope: 'openid email profile',
        access_type: 'offline',
        state
    });
    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}
export async function exchangeGoogleCode(code) {
    if (!isGoogleAuthConfigured())
        return null;
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            code,
            client_id: env.googleClientId,
            client_secret: env.googleClientSecret,
            redirect_uri: env.googleRedirectUri,
            grant_type: 'authorization_code'
        })
    });
    if (!tokenRes.ok)
        return null;
    const tokenData = (await tokenRes.json());
    if (!tokenData.access_token)
        return null;
    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: { Authorization: `Bearer ${tokenData.access_token}` }
    });
    if (!userRes.ok)
        return null;
    const profile = (await userRes.json());
    if (!profile.id || !profile.email)
        return null;
    return {
        googleId: profile.id,
        email: profile.email.toLowerCase(),
        name: profile.name || profile.email.split('@')[0]
    };
}
