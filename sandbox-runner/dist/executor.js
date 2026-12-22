import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { validateCodeSafety } from './safety.js';
const MAX_OUTPUT_BYTES = 64 * 1024;
const IS_WINDOWS = process.platform === 'win32';
function buildMinimalEnv() {
    const env = {
        PATH: process.env.PATH || '',
        LANG: 'C.UTF-8',
        PYTHONIOENCODING: 'utf-8'
    };
    if (IS_WINDOWS) {
        if (process.env.SystemRoot)
            env.SystemRoot = process.env.SystemRoot;
        if (process.env.TEMP)
            env.TEMP = process.env.TEMP;
        if (process.env.TMP)
            env.TMP = process.env.TMP;
    }
    return env;
}
function runProcess(command, args, cwd, stdinData, timeoutMs) {
    return new Promise((resolve) => {
        const start = Date.now();
        let stdout = '';
        let stderr = '';
        let settled = false;
        let timedOut = false;
        const child = spawn(command, args, {
            cwd,
            env: buildMinimalEnv(),
            windowsHide: true,
            stdio: ['pipe', 'pipe', 'pipe']
        });
        const timer = setTimeout(() => {
            timedOut = true;
            try {
                child.kill('SIGKILL');
            }
            catch {
                // Process already exited
            }
        }, timeoutMs);
        child.stdout.on('data', (chunk) => {
            if (Buffer.byteLength(stdout, 'utf8') < MAX_OUTPUT_BYTES) {
                stdout += chunk.toString('utf8');
                if (Buffer.byteLength(stdout, 'utf8') > MAX_OUTPUT_BYTES) {
                    stdout = stdout.slice(0, MAX_OUTPUT_BYTES) + '\n... [output truncated at 64KB]';
                }
            }
        });
        child.stderr.on('data', (chunk) => {
            if (Buffer.byteLength(stderr, 'utf8') < MAX_OUTPUT_BYTES) {
                stderr += chunk.toString('utf8');
                if (Buffer.byteLength(stderr, 'utf8') > MAX_OUTPUT_BYTES) {
                    stderr = stderr.slice(0, MAX_OUTPUT_BYTES) + '\n... [stderr truncated at 64KB]';
                }
            }
        });
        child.on('error', (err) => {
            if (settled)
                return;
            settled = true;
            clearTimeout(timer);
            resolve({
                stdout,
                stderr,
                exitCode: -1,
                timedOut,
                elapsedMs: Date.now() - start,
                spawnError: err.message
            });
        });
        child.on('close', (code) => {
            if (settled)
                return;
            settled = true;
            clearTimeout(timer);
            resolve({
                stdout,
                stderr,
                exitCode: code,
                timedOut,
                elapsedMs: Date.now() - start
            });
        });
        if (stdinData) {
            child.stdin.write(stdinData);
        }
        child.stdin.end();
    });
}
function resolveJavaClassName(code) {
    const publicClassMatch = code.match(/public\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
    if (publicClassMatch)
        return publicClassMatch[1];
    const anyClassMatch = code.match(/class\s+([A-Za-z_][A-Za-z0-9_]*)/);
    if (anyClassMatch)
        return anyClassMatch[1];
    return 'Main';
}
function cleanSandboxPaths(text, workDir) {
    if (!text)
        return '';
    const escaped = workDir.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(escaped + '[\\\\/]?', 'gi'), '').trim();
}
/**
 * Executes Java, Python, or C inside a freshly created ephemeral directory with strict limits.
 */
export async function executeInSandbox(req) {
    const safety = validateCodeSafety(req.language, req.code);
    if (!safety.safe) {
        return {
            status: 'Security Blocked',
            stdout: '',
            stderr: safety.reason || 'Code blocked by sandbox security policy.',
            compileOutput: '',
            exitCode: null,
            executionTimeMs: 0,
            engine: 'CodeMaster Sandbox Runner'
        };
    }
    const workDir = path.join(os.tmpdir(), `codemaster-sb-${randomUUID()}`);
    const timeoutMs = Math.min(Math.max(req.timeoutMs ?? 3500, 500), 8000);
    const stdin = req.stdin ?? '';
    await fs.mkdir(workDir, { recursive: true });
    try {
        if (req.language === 'python') {
            const filePath = path.join(workDir, 'main.py');
            await fs.writeFile(filePath, req.code, 'utf8');
            // Stage 1: Compile/Syntax check separated from runtime errors
            const pythonBin = IS_WINDOWS ? 'python' : 'python3';
            const syntaxCheck = await runProcess(pythonBin, ['-I', '-B', '-m', 'py_compile', 'main.py'], workDir, '', 4000);
            if (syntaxCheck.spawnError) {
                return {
                    status: 'Runtime Error',
                    stdout: '',
                    stderr: `Python interpreter unavailable: ${syntaxCheck.spawnError}`,
                    compileOutput: '',
                    exitCode: -1,
                    executionTimeMs: syntaxCheck.elapsedMs,
                    engine: 'CodeMaster Isolated Python Sandbox'
                };
            }
            if (syntaxCheck.exitCode !== 0) {
                return {
                    status: 'Compilation Error',
                    stdout: '',
                    stderr: '',
                    compileOutput: cleanSandboxPaths(syntaxCheck.stderr || syntaxCheck.stdout, workDir),
                    exitCode: syntaxCheck.exitCode,
                    executionTimeMs: syntaxCheck.elapsedMs,
                    engine: 'CodeMaster Isolated Python Sandbox'
                };
            }
            // Stage 2: Execute isolated Python (-I ignores user site-packages & PYTHONPATH)
            const runResult = await runProcess(pythonBin, ['-I', '-B', 'main.py'], workDir, stdin, timeoutMs);
            if (runResult.timedOut) {
                return {
                    status: 'Time Limit Exceeded',
                    stdout: runResult.stdout.trimEnd(),
                    stderr: `Execution exceeded ${timeoutMs}ms time limit (possible infinite loop).`,
                    compileOutput: '',
                    exitCode: null,
                    executionTimeMs: runResult.elapsedMs,
                    engine: 'CodeMaster Isolated Python Sandbox'
                };
            }
            if (runResult.exitCode !== 0) {
                return {
                    status: 'Runtime Error',
                    stdout: runResult.stdout.trimEnd(),
                    stderr: cleanSandboxPaths(runResult.stderr, workDir),
                    compileOutput: '',
                    exitCode: runResult.exitCode,
                    executionTimeMs: runResult.elapsedMs,
                    engine: 'CodeMaster Isolated Python Sandbox'
                };
            }
            return {
                status: 'Accepted',
                stdout: runResult.stdout.replace(/\r\n/g, '\n').trimEnd(),
                stderr: cleanSandboxPaths(runResult.stderr, workDir),
                compileOutput: '',
                exitCode: 0,
                executionTimeMs: runResult.elapsedMs,
                engine: 'CodeMaster Isolated Python Sandbox'
            };
        }
        if (req.language === 'c') {
            const sourcePath = path.join(workDir, 'main.c');
            const binaryName = IS_WINDOWS ? 'main.exe' : 'main.out';
            const binaryPath = path.join(workDir, binaryName);
            await fs.writeFile(sourcePath, req.code, 'utf8');
            // Stage 1: Compile C code using GCC
            const compile = await runProcess('gcc', ['-Wall', '-std=c11', 'main.c', '-o', binaryName, '-lm'], workDir, '', 6000);
            if (compile.spawnError) {
                return {
                    status: 'Runtime Error',
                    stdout: '',
                    stderr: `GCC compiler unavailable: ${compile.spawnError}`,
                    compileOutput: '',
                    exitCode: -1,
                    executionTimeMs: compile.elapsedMs,
                    engine: 'CodeMaster Isolated C Sandbox'
                };
            }
            if (compile.exitCode !== 0) {
                return {
                    status: 'Compilation Error',
                    stdout: '',
                    stderr: '',
                    compileOutput: cleanSandboxPaths(compile.stderr || compile.stdout, workDir),
                    exitCode: compile.exitCode,
                    executionTimeMs: compile.elapsedMs,
                    engine: 'CodeMaster Isolated C Sandbox'
                };
            }
            // Stage 2: Execute compiled binary
            const runResult = await runProcess(binaryPath, [], workDir, stdin, timeoutMs);
            if (runResult.timedOut) {
                return {
                    status: 'Time Limit Exceeded',
                    stdout: runResult.stdout.trimEnd(),
                    stderr: `Execution exceeded ${timeoutMs}ms time limit (possible infinite loop).`,
                    compileOutput: cleanSandboxPaths(compile.stderr, workDir),
                    exitCode: null,
                    executionTimeMs: runResult.elapsedMs,
                    engine: 'CodeMaster Isolated C Sandbox'
                };
            }
            if (runResult.exitCode !== 0) {
                const crashNote = runResult.stderr.trim() ||
                    `Process exited abnormally with code ${runResult.exitCode} (possible segmentation fault, invalid pointer dereference, or missing return 0).`;
                return {
                    status: 'Runtime Error',
                    stdout: runResult.stdout.replace(/\r\n/g, '\n').trimEnd(),
                    stderr: cleanSandboxPaths(crashNote, workDir),
                    compileOutput: cleanSandboxPaths(compile.stderr, workDir),
                    exitCode: runResult.exitCode,
                    executionTimeMs: runResult.elapsedMs,
                    engine: 'CodeMaster Isolated C Sandbox'
                };
            }
            return {
                status: 'Accepted',
                stdout: runResult.stdout.replace(/\r\n/g, '\n').trimEnd(),
                stderr: cleanSandboxPaths(runResult.stderr, workDir),
                compileOutput: cleanSandboxPaths(compile.stderr, workDir),
                exitCode: 0,
                executionTimeMs: runResult.elapsedMs,
                engine: 'CodeMaster Isolated C Sandbox'
            };
        }
        // Java execution
        const className = resolveJavaClassName(req.code);
        const sourceFile = `${className}.java`;
        await fs.writeFile(path.join(workDir, sourceFile), req.code, 'utf8');
        const compile = await runProcess('javac', ['-encoding', 'UTF-8', sourceFile], workDir, '', 7000);
        if (compile.spawnError) {
            return {
                status: 'Runtime Error',
                stdout: '',
                stderr: `javac compiler unavailable: ${compile.spawnError}`,
                compileOutput: '',
                exitCode: -1,
                executionTimeMs: compile.elapsedMs,
                engine: 'CodeMaster Isolated JVM Sandbox'
            };
        }
        if (compile.exitCode !== 0) {
            return {
                status: 'Compilation Error',
                stdout: '',
                stderr: '',
                compileOutput: cleanSandboxPaths(compile.stderr || compile.stdout, workDir),
                exitCode: compile.exitCode,
                executionTimeMs: compile.elapsedMs,
                engine: 'CodeMaster Isolated JVM Sandbox'
            };
        }
        const runResult = await runProcess('java', ['-Xmx128m', '-Dfile.encoding=UTF-8', '-cp', workDir, className], workDir, stdin, timeoutMs);
        if (runResult.timedOut) {
            return {
                status: 'Time Limit Exceeded',
                stdout: runResult.stdout.trimEnd(),
                stderr: `Execution exceeded ${timeoutMs}ms time limit (possible infinite loop).`,
                compileOutput: '',
                exitCode: null,
                executionTimeMs: runResult.elapsedMs,
                engine: 'CodeMaster Isolated JVM Sandbox'
            };
        }
        if (runResult.exitCode !== 0) {
            return {
                status: 'Runtime Error',
                stdout: runResult.stdout.replace(/\r\n/g, '\n').trimEnd(),
                stderr: cleanSandboxPaths(runResult.stderr, workDir),
                compileOutput: '',
                exitCode: runResult.exitCode,
                executionTimeMs: runResult.elapsedMs,
                engine: 'CodeMaster Isolated JVM Sandbox'
            };
        }
        return {
            status: 'Accepted',
            stdout: runResult.stdout.replace(/\r\n/g, '\n').trimEnd(),
            stderr: cleanSandboxPaths(runResult.stderr, workDir),
            compileOutput: '',
            exitCode: 0,
            executionTimeMs: runResult.elapsedMs,
            engine: 'CodeMaster Isolated JVM Sandbox'
        };
    }
    finally {
        await fs.rm(workDir, { recursive: true, force: true }).catch(() => undefined);
    }
}
