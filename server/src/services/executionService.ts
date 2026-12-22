import { env } from '../config/env.js';
import { Language } from '../data/curriculum/types.js';

export interface CodeExecutionResult {
  status:
    | 'Accepted'
    | 'Wrong Answer'
    | 'Compilation Error'
    | 'Runtime Error'
    | 'Time Limit Exceeded'
    | 'Security Blocked';
  stdout: string;
  stderr: string;
  compileOutput: string;
  exitCode: number | null;
  executionTimeMs: number;
  engine: string;
}

export interface TestCaseInput {
  id: number;
  inputData: string;
  expectedOutput: string;
  isHidden: boolean;
  explanation: string;
}

export interface TestCaseOutcome {
  testCaseId: number;
  passed: boolean;
  isHidden: boolean;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  status: string;
  error: string;
  executionTimeMs: number;
}

export interface EvaluationSummary {
  overallStatus: CodeExecutionResult['status'];
  passedTests: number;
  totalTests: number;
  executionTimeMs: number;
  stdout: string;
  stderr: string;
  compileOutput: string;
  engine: string;
  results: TestCaseOutcome[];
}

const JUDGE0_LANGUAGE_IDS: Record<Language, number> = {
  c: 50,      // C (GCC 9.2.0)
  java: 62,   // Java (OpenJDK 13.0.1)
  python: 71  // Python (3.8.1)
};

function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .trim();
}

async function executeViaJudge0(
  language: Language,
  code: string,
  stdin: string
): Promise<CodeExecutionResult> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };
  if (env.judge0ApiKey) {
    headers['X-RapidAPI-Key'] = env.judge0ApiKey;
  }
  if (env.judge0ApiHost) {
    headers['X-RapidAPI-Host'] = env.judge0ApiHost;
  }

  const baseUrl = env.judge0ApiUrl.replace(/\/$/, '');
  const response = await fetch(`${baseUrl}/submissions?base64_encoded=false&wait=true`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      language_id: JUDGE0_LANGUAGE_IDS[language],
      source_code: code,
      stdin,
      cpu_time_limit: 3,
      memory_limit: 128000
    }),
    signal: AbortSignal.timeout(15_000)
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Judge0 API error (${response.status}): ${errText}`);
  }

  const data = (await response.json()) as {
    stdout?: string | null;
    stderr?: string | null;
    compile_output?: string | null;
    time?: string | null;
    status?: { id: number; description: string };
  };

  const statusId = data.status?.id ?? 3;
  let status: CodeExecutionResult['status'] = 'Accepted';
  if (statusId === 6) status = 'Compilation Error';
  else if (statusId === 5) status = 'Time Limit Exceeded';
  else if (statusId >= 7 && statusId <= 14) status = 'Runtime Error';

  return {
    status,
    stdout: (data.stdout ?? '').replace(/\r\n/g, '\n').trimEnd(),
    stderr: (data.stderr ?? '').trim(),
    compileOutput: (data.compile_output ?? '').trim(),
    exitCode: statusId === 3 ? 0 : 1,
    executionTimeMs: Math.round(Number(data.time || 0) * 1000),
    engine: 'Judge0 Sandboxed API'
  };
}

async function executeViaSandboxService(
  language: Language,
  code: string,
  stdin: string
): Promise<CodeExecutionResult> {
  const runnerUrl = (process.env.SANDBOX_RUNNER_URL || env.sandboxRunnerUrl).replace(/\/$/, '');
  const token = process.env.SANDBOX_SERVICE_TOKEN || env.sandboxServiceToken;

  const response = await fetch(`${runnerUrl}/execute`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-sandbox-token': token
    },
    body: JSON.stringify({
      language,
      code,
      stdin,
      timeoutMs: 3500
    }),
    signal: AbortSignal.timeout(15_000)
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Sandbox runner returned HTTP ${response.status}: ${text}`);
  }

  return (await response.json()) as CodeExecutionResult;
}

/**
 * Delegates untrusted code execution strictly to Judge0 or the isolated Sandbox Runner service.
 * Never executes user-submitted code inside the Express application server process.
 */
export async function executeSandboxedCode(
  language: Language,
  code: string,
  stdin = ''
): Promise<CodeExecutionResult> {
  if (env.judge0ApiUrl) {
    return executeViaJudge0(language, code, stdin);
  }
  return executeViaSandboxService(language, code, stdin);
}

/**
 * Evaluates user code against an ordered suite of test cases (visible & hidden).
 */
export async function evaluateAgainstTestCases(
  language: Language,
  code: string,
  testCases: TestCaseInput[]
): Promise<EvaluationSummary> {
  if (testCases.length === 0) {
    const single = await executeSandboxedCode(language, code, '');
    return {
      overallStatus: single.status,
      passedTests: single.status === 'Accepted' ? 1 : 0,
      totalTests: 1,
      executionTimeMs: single.executionTimeMs,
      stdout: single.stdout,
      stderr: single.stderr,
      compileOutput: single.compileOutput,
      engine: single.engine,
      results: []
    };
  }

  const outcomes: TestCaseOutcome[] = [];
  let passedTests = 0;
  let totalTime = 0;
  let overallStatus: CodeExecutionResult['status'] = 'Accepted';
  let primaryStdout = '';
  let primaryStderr = '';
  let primaryCompile = '';
  let engine = '';

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const run = await executeSandboxedCode(language, code, tc.inputData);
    engine = run.engine;
    totalTime += run.executionTimeMs;

    if (i === 0) {
      primaryStdout = run.stdout;
      primaryStderr = run.stderr;
      primaryCompile = run.compileOutput;
    }

    if (run.status === 'Compilation Error' || run.status === 'Security Blocked') {
      overallStatus = run.status;
      outcomes.push({
        testCaseId: tc.id,
        passed: false,
        isHidden: tc.isHidden,
        input: tc.isHidden ? '[Hidden]' : tc.inputData,
        expectedOutput: tc.isHidden ? '[Hidden]' : tc.expectedOutput,
        actualOutput: '',
        status: run.status,
        error: run.compileOutput || run.stderr,
        executionTimeMs: run.executionTimeMs
      });
      // Stop evaluating remaining cases if compilation/security failed
      for (let j = i + 1; j < testCases.length; j++) {
        outcomes.push({
          testCaseId: testCases[j].id,
          passed: false,
          isHidden: testCases[j].isHidden,
          input: testCases[j].isHidden ? '[Hidden]' : testCases[j].inputData,
          expectedOutput: testCases[j].isHidden ? '[Hidden]' : testCases[j].expectedOutput,
          actualOutput: '',
          status: run.status,
          error: run.compileOutput || run.stderr,
          executionTimeMs: 0
        });
      }
      break;
    }

    const actualNorm = normalizeOutput(run.stdout);
    const expectedNorm = normalizeOutput(tc.expectedOutput);
    const passed = run.status === 'Accepted' && actualNorm === expectedNorm;

    if (passed) {
      passedTests++;
    } else if (overallStatus === 'Accepted') {
      overallStatus = run.status === 'Accepted' ? 'Wrong Answer' : run.status;
      if (!primaryStderr && run.stderr) primaryStderr = run.stderr;
    }

    outcomes.push({
      testCaseId: tc.id,
      passed,
      isHidden: tc.isHidden,
      input: tc.isHidden ? '[Hidden]' : tc.inputData,
      expectedOutput: tc.isHidden ? '[Hidden]' : tc.expectedOutput,
      actualOutput: tc.isHidden && !passed ? '[Hidden output mismatch]' : run.stdout,
      status: passed ? 'Accepted' : run.status === 'Accepted' ? 'Wrong Answer' : run.status,
      error: run.stderr,
      executionTimeMs: run.executionTimeMs
    });
  }

  return {
    overallStatus,
    passedTests,
    totalTests: testCases.length,
    executionTimeMs: totalTime,
    stdout: primaryStdout,
    stderr: primaryStderr,
    compileOutput: primaryCompile,
    engine,
    results: outcomes
  };
}
