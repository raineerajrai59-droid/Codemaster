import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Eraser, Moon, Play, RotateCcw, Sun, Terminal } from 'lucide-react';
import { MonacoRunner } from '../components/code/MonacoRunner';
import { Button } from '../components/ui/Primitives';
import { useTheme } from '../context/ThemeContext';
import { apiRequest } from '../lib/api';
import { ExecutionResult, Language } from '../types';

const FILE_META: Record<Language, { filename: string; label: string }> = {
  python: { filename: 'main.py', label: 'Python 3.12' },
  java: { filename: 'Main.java', label: 'Java 23' },
  c: { filename: 'main.c', label: 'GCC C11' }
};

const SAMPLES: Record<Language, Array<{ title: string; code: string; stdin: string }>> = {
  python: [
    {
      title: 'List Comprehension',
      code: `nums = [1, 2, 3, 4, 5, 6]\nevens = [n * n for n in nums if n % 2 == 0]\nprint("Squared evens:", evens)`,
      stdin: ''
    },
    {
      title: 'Fibonacci Generator (stdin)',
      code: `n = int(input() or 7)\na, b = 0, 1\nout = []\nfor _ in range(n):\n    out.append(str(a))\n    a, b = b, a + b\nprint(" -> ".join(out))`,
      stdin: '7'
    }
  ],
  java: [
    {
      title: 'Stream API Average',
      code: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> scores = List.of(75, 92, 88, 60, 95);\n        double avg = scores.stream().mapToInt(Integer::intValue).average().orElse(0);\n        System.out.println("Average Score: " + avg);\n    }\n}`,
      stdin: ''
    },
    {
      title: 'Scanner Input',
      code: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String name = sc.hasNextLine() ? sc.nextLine() : "Learner";\n        System.out.println("Hello, " + name + "!");\n    }\n}`,
      stdin: 'CodeMaster Dev'
    }
  ],
  c: [
    {
      title: 'Pointer Array Traversal',
      code: `#include <stdio.h>\n\nint main(void) {\n    int arr[] = {10, 20, 30, 40};\n    int *p = arr, sum = 0;\n    for (int i = 0; i < 4; i++) sum += *(p + i);\n    printf("Pointer Sum = %d\\n", sum);\n    return 0;\n}`,
      stdin: ''
    },
    {
      title: 'Dynamic Memory (calloc)',
      code: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n = 4;\n    if (scanf("%d", &n) != 1) n = 4;\n    int *buf = calloc(n, sizeof(int));\n    if (!buf) return 1;\n    for (int i = 0; i < n; i++) buf[i] = (i + 1) * 10;\n    printf("Last item: %d\\n", buf[n - 1]);\n    free(buf);\n    return 0;\n}`,
      stdin: '5'
    }
  ]
};

export function PlaygroundPage() {
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [language, setLanguage] = useState<Language>('python');
  const [sampleIdx, setSampleIdx] = useState(0);
  const [code, setCode] = useState(SAMPLES.python[0].code);
  const [stdin, setStdin] = useState(SAMPLES.python[0].stdin);
  const [editorTheme, setEditorTheme] = useState<'dark' | 'light'>(theme);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [terminalTab, setTerminalTab] = useState<'output' | 'compile' | 'stderr' | 'stdin'>('output');

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    setSampleIdx(0);
    setCode(SAMPLES[nextLang][0].code);
    setStdin(SAMPLES[nextLang][0].stdin);
    setResult(null);
    setErrorMsg(null);
  };

  const handleSampleChange = (idx: number) => {
    setSampleIdx(idx);
    setCode(SAMPLES[language][idx].code);
    setStdin(SAMPLES[language][idx].stdin);
    setResult(null);
    setErrorMsg(null);
  };

  const handleRun = async () => {
    setRunning(true);
    setErrorMsg(null);
    try {
      const res = await apiRequest<ExecutionResult>('/execute', {
        method: 'POST',
        body: JSON.stringify({ language, code, stdin })
      });
      setResult(res);
      if (res.compileOutput) setTerminalTab('compile');
      else if (res.stderr) setTerminalTab('stderr');
      else setTerminalTab('output');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Execution service unavailable');
      setTerminalTab('stderr');
    } finally {
      setRunning(false);
    }
  };

  const statusTone =
    !result
      ? 'text-[var(--text-muted)]'
      : result.status === 'Accepted'
        ? 'text-[#70D6B0]'
        : result.status === 'Compilation Error'
          ? 'text-[#F0A36B]'
          : 'text-[#F87171]';

  return (
    <div className="min-h-[calc(100vh-3.5rem)] lg:h-[calc(100vh-3.5rem)] flex flex-col bg-[var(--bg-canvas)]">
      {/* Clean IDE Top Toolbar */}
      <div className="px-4 py-2.5 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
        {/* Realistic Editor File Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 min-w-0 max-w-full">
          {(['python', 'java', 'c'] as Language[]).map((lang) => {
            const active = language === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => handleLanguageChange(lang)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--bg-code)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {FILE_META[lang].filename}
              </button>
            );
          })}

          <span className="h-4 w-px bg-[var(--border-subtle)] mx-1 hidden sm:inline-block" />

          <select
            aria-label="Select Sample Program"
            value={sampleIdx}
            onChange={(e) => handleSampleChange(Number(e.target.value))}
            className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] max-w-full min-w-0"
          >
            {SAMPLES[language].map((s, idx) => (
              <option key={s.title} value={idx}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setEditorTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            className="p-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            title="Toggle Editor Theme"
          >
            {editorTheme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#F0A36B]" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() =>
              navigate('/tutor', {
                state: {
                  language,
                  code,
                  errorOutput: result?.compileOutput || result?.stderr || '',
                  prompt:
                    result?.compileOutput || result?.stderr
                      ? 'Why is my program showing this error?'
                      : 'Explain this code line by line.'
                }
              })
            }
          >
            <Bot className="w-3.5 h-3.5 text-[#A78BFA]" /> AI Tutor
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setCode(SAMPLES[language][sampleIdx].code);
              setStdin(SAMPLES[language][sampleIdx].stdin);
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setResult(null);
              setErrorMsg(null);
            }}
          >
            <Eraser className="w-3.5 h-3.5" /> Clear
          </Button>

          <Button size="sm" variant="cyan" loading={running} onClick={handleRun}>
            <Play className="w-3.5 h-3.5 fill-current" /> Run Code
          </Button>
        </div>
      </div>

      {/* Main Split Workspace: Editor vs Terminal/Diagnostics */}
      <div className="flex-1 grid lg:grid-cols-12 min-h-0">
        {/* Editor Pane */}
        <div className="lg:col-span-7 min-w-0 flex flex-col p-3 sm:p-4 min-h-[400px] lg:min-h-0">
          <div className="flex-1 min-h-[340px] lg:min-h-0 h-full">
            <MonacoRunner
              language={language}
              value={code}
              onChange={setCode}
              height="100%"
              editorThemeOverride={editorTheme}
            />
          </div>
          <div className="pt-2 px-1 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
            <span>{FILE_META[language].label} · {FILE_META[language].filename}</span>
            <span>{code.split('\n').length} lines</span>
          </div>
        </div>

        {/* Separated Output / Terminal Pane */}
        <div className="lg:col-span-5 min-w-0 border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex flex-col min-h-[280px] lg:min-h-0">
          {/* Terminal Tabs & Execution Status */}
          <div className="px-4 py-2 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              {(
                [
                  ['output', 'Output'],
                  ['compile', result?.compileOutput ? 'Compile (!)' : 'Compile'],
                  ['stderr', result?.stderr ? 'Errors (!)' : 'Errors'],
                  ['stdin', 'Stdin']
                ] as const
              ).map(([tabId, label]) => (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => setTerminalTab(tabId)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    terminalTab === tabId
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className={`text-xs font-mono font-medium ${statusTone}`}>
              {result ? `${result.status} · ${result.executionTimeMs}ms` : 'Ready'}
            </div>
          </div>

          {/* Terminal Body */}
          <div className="flex-1 p-4 bg-[var(--bg-code)] overflow-y-auto font-mono text-xs sm:text-sm">
            {terminalTab === 'output' && (
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>{result ? result.engine : 'Sandboxed execution ready'}</span>
                </div>
                {result ? (
                  <pre className="whitespace-pre-wrap text-[var(--text-primary)] leading-6">
                    {result.stdout || '(No standard output)'}
                  </pre>
                ) : (
                  <p className="text-[var(--text-muted)] text-xs">Click Run Code to execute your program.</p>
                )}
              </div>
            )}

            {terminalTab === 'compile' && (
              <pre className="whitespace-pre-wrap text-[#F0A36B] leading-6 text-xs">
                {result?.compileOutput || 'No compilation errors or warnings.'}
              </pre>
            )}

            {terminalTab === 'stderr' && (
              <pre className="whitespace-pre-wrap text-[#F87171] leading-6 text-xs">
                {errorMsg || result?.stderr || 'No runtime errors.'}
              </pre>
            )}

            {terminalTab === 'stdin' && (
              <div className="space-y-2 h-full flex flex-col">
                <label className="text-[11px] text-[var(--text-muted)]">
                  Standard Input Stream (passed to Scanner / input() / scanf):
                </label>
                <textarea
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  rows={6}
                  placeholder="Enter stdin lines here..."
                  className="w-full p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
