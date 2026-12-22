import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { z } from 'zod';
import { executeInSandbox } from './executor.js';
const app = express();
const PORT = Number(process.env.SANDBOX_PORT || 4001);
const SERVICE_TOKEN = process.env.SANDBOX_SERVICE_TOKEN || 'codemaster-sandbox-internal-token-dev';
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '128kb' }));
const executeSchema = z.object({
    language: z.enum(['java', 'python', 'c']),
    code: z.string().min(1).max(65_536),
    stdin: z.string().max(32_768).optional().default(''),
    timeoutMs: z.number().int().min(500).max(8000).optional().default(3500)
});
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'codemaster-sandbox-runner' });
});
app.post('/execute', async (req, res) => {
    const token = req.header('x-sandbox-token');
    if (token !== SERVICE_TOKEN) {
        res.status(401).json({ error: 'Unauthorized sandbox invocation' });
        return;
    }
    const parsed = executeSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: 'Invalid execution payload', details: parsed.error.flatten() });
        return;
    }
    try {
        const result = await executeInSandbox(parsed.data);
        res.json(result);
    }
    catch (err) {
        res.status(500).json({
            status: 'Runtime Error',
            stdout: '',
            stderr: err instanceof Error ? err.message : 'Unexpected sandbox error',
            compileOutput: '',
            exitCode: -1,
            executionTimeMs: 0,
            engine: 'CodeMaster Sandbox Runner'
        });
    }
});
app.listen(PORT, () => {
    console.log(`[CodeMaster Sandbox] Isolated code execution service listening on port ${PORT}`);
});
