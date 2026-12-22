import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
export const env = {
    port: Number(process.env.PORT || 4000),
    nodeEnv: process.env.NODE_ENV || 'development',
    clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
    databaseUrl: process.env.DATABASE_URL?.trim() || '',
    jwtSecret: process.env.JWT_SECRET || 'codemaster-dev-jwt-secret-change-in-production-min-32-chars',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
    googleClientId: process.env.GOOGLE_CLIENT_ID?.trim() || '',
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET?.trim() || '',
    googleRedirectUri: process.env.GOOGLE_REDIRECT_URI?.trim() || 'http://localhost:4000/api/auth/google/callback',
    judge0ApiUrl: process.env.JUDGE0_API_URL?.trim() || '',
    judge0ApiKey: process.env.JUDGE0_API_KEY?.trim() || '',
    judge0ApiHost: process.env.JUDGE0_API_HOST?.trim() || '',
    sandboxRunnerUrl: process.env.SANDBOX_RUNNER_URL?.trim() || 'http://localhost:4001',
    sandboxServiceToken: process.env.SANDBOX_SERVICE_TOKEN?.trim() || 'codemaster-sandbox-internal-token-dev',
    geminiApiKey: process.env.GEMINI_API_KEY?.trim() || '',
    geminiModel: process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash',
    openaiApiKey: process.env.OPENAI_API_KEY?.trim() || '',
    openaiModel: process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini',
    openaiBaseUrl: process.env.OPENAI_BASE_URL?.trim() || 'https://api.openai.com/v1'
};
