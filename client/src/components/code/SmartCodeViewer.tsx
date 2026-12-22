import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Edit3,
  Info,
  Play,
  RotateCcw,
  Terminal,
  X
} from 'lucide-react';
import { apiRequest } from '../../lib/api';
import { TokenCategory, tokenizeLine } from '../../lib/syntaxTokenizer';
import { ExecutionResult, KeywordExplanation, Language } from '../../types';
import { Button } from '../ui/Primitives';

interface SmartCodeViewerProps {
  title?: string;
  language: Language;
  initialCode: string;
  expectedOutput?: string;
  keywordDictionary?: Record<string, KeywordExplanation>;
  highlightedLine?: number | null;
  onLineClick?: (lineNumber: number) => void;
  showControls?: boolean;
}

const TOKEN_STYLES: Record<TokenCategory, string> = {
  keyword: 'text-[var(--tok-keyword)] font-semibold',
  type: 'text-[var(--tok-type)] font-medium',
  variable: 'text-[var(--tok-variable)]',
  function: 'text-[var(--tok-function)] font-medium',
  string: 'text-[var(--tok-string)]',
  comment: 'text-[var(--tok-comment)] italic',
  operator: 'text-[var(--tok-operator)] font-medium',
  number: 'text-[var(--tok-number)]',
  plain: 'text-[var(--text-primary)]'
};

const FILE_EXT: Record<Language, string> = {
  java: 'Main.java',
  python: 'main.py',
  c: 'main.c'
};

export function SmartCodeViewer({
  title = 'Interactive Example',
  language,
  initialCode,
  expectedOutput = '',
  keywordDictionary = {},
  highlightedLine = null,
  onLineClick,
  showControls = true
}: SmartCodeViewerProps) {
  const [code, setCode] = useState(initialCode);
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [execResult, setExecResult] = useState<ExecutionResult | null>(null);
  const [execError, setExecError] = useState<string | null>(null);
  const [selectedKeyword, setSelectedKeyword] = useState<KeywordExplanation | null>(null);
  const [hoveredKeyword, setHoveredKeyword] = useState<KeywordExplanation | null>(null);

  useEffect(() => {
    setCode(initialCode);
    setExecResult(null);
    setExecError(null);
    setIsEditing(false);
  }, [initialCode]);

  const lines = useMemo(() => code.split('\n'), [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setExecResult(null);
    setExecError(null);
  };

  const handleRun = async () => {
    setRunning(true);
    setExecError(null);
    try {
      const res = await apiRequest<ExecutionResult>('/execute', {
        method: 'POST',
        body: JSON.stringify({ language, code, stdin: '' })
      });
      setExecResult(res);
    } catch (err) {
      setExecError(err instanceof Error ? err.message : 'Execution failed');
    } finally {
      setRunning(false);
    }
  };

  const activeKeyword = selectedKeyword || hoveredKeyword;

  return (
    <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-code)]">
      {/* Realistic IDE File Tab & Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono text-[var(--text-primary)] font-medium px-2 py-0.5 rounded bg-[var(--bg-code)] border border-[var(--border-subtle)]">
              {FILE_EXT[language]}
            </span>
            <span className="text-[var(--text-secondary)] hidden sm:inline truncate max-w-[220px]">
              {title}
            </span>
          </div>
        </div>

        {showControls && (
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setIsEditing((e) => !e)}
              className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <Edit3 className="w-3 h-3" />
              {isEditing ? 'Inspect' : 'Edit'}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-[#70D6B0]" /> : <Copy className="w-3 h-3" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
            <Button size="sm" variant="cyan" loading={running} onClick={handleRun}>
              <Play className="w-3 h-3 fill-current" />
              Run Code
            </Button>
          </div>
        )}
      </div>

      {/* Subtle Inspector Hint Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-1.5 text-[11px] border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
        <span className="font-mono uppercase tracking-wider">{language} · UTF-8</span>
        <span>Click any highlighted keyword to inspect its semantics</span>
      </div>

      {/* Editor Surface */}
      <div className="overflow-x-auto">
        {isEditing ? (
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={Math.max(6, lines.length + 1)}
            spellCheck={false}
            className="w-full p-4 font-mono text-[13px] bg-transparent text-[var(--text-primary)] focus:outline-none resize-y leading-6"
          />
        ) : (
          <div className="py-3 px-2 font-mono text-[13px] leading-6 min-w-max">
            {lines.map((line, idx) => {
              const lineNum = idx + 1;
              const tokens = tokenizeLine(line, language, keywordDictionary);
              const isHighlighted = highlightedLine === lineNum;
              return (
                <div
                  key={lineNum}
                  onClick={() => onLineClick?.(lineNum)}
                  className={`flex items-start px-2 rounded transition-colors ${
                    isHighlighted
                      ? 'bg-[#6488FF]/15 ring-1 ring-[#6488FF]/35'
                      : 'hover:bg-[var(--bg-surface)]/70'
                  } ${onLineClick ? 'cursor-pointer' : ''}`}
                >
                  <span className="w-8 shrink-0 select-none text-right pr-3.5 text-[var(--text-muted)] text-xs pt-0.5 border-r border-[var(--border-subtle)] mr-3">
                    {lineNum}
                  </span>
                  <span className="whitespace-pre">
                    {tokens.length === 0 ? ' ' : tokens.map((tok, tIdx) => {
                      const interactive = Boolean(tok.keywordInfo);
                      if (!interactive) {
                        return (
                          <span key={tIdx} className={TOKEN_STYLES[tok.category]}>
                            {tok.text}
                          </span>
                        );
                      }
                      return (
                        <button
                          key={tIdx}
                          type="button"
                          onMouseEnter={() => setHoveredKeyword(tok.keywordInfo!)}
                          onMouseLeave={() => setHoveredKeyword(null)}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedKeyword(tok.keywordInfo!);
                          }}
                          title={`Click to inspect "${tok.text}"`}
                          className={`${TOKEN_STYLES[tok.category]} underline decoration-[#A78BFA]/45 decoration-dotted underline-offset-4 hover:bg-[#A78BFA]/15 rounded px-0.5 transition-colors cursor-pointer`}
                        >
                          {tok.text}
                        </button>
                      );
                    })}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Inline Keyword Inspector */}
      {activeKeyword && (
        <div className="px-4 py-3 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info className="w-3.5 h-3.5 text-[#A78BFA]" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                Keyword Inspector
              </span>
              <code className="text-xs font-semibold px-2 py-0.5 rounded bg-[#A78BFA]/15 text-[#A78BFA] border border-[#A78BFA]/25">
                {activeKeyword.keyword}
              </code>
            </div>
            {selectedKeyword && (
              <button
                type="button"
                onClick={() => setSelectedKeyword(null)}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Close
              </button>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-primary)]">
            <strong className="text-[#70D6B0] font-medium">Meaning:</strong> {activeKeyword.meaning}
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            <strong className="text-[#6488FF] font-medium">Why used:</strong> {activeKeyword.whyUsed}
          </p>
          <div className="grid sm:grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg p-2.5 bg-[var(--bg-code)] border border-[var(--border-subtle)]">
              <span className="text-[10px] font-mono uppercase text-[var(--text-muted)] block mb-1">Syntax</span>
              <code className="text-xs text-[var(--text-primary)]">{activeKeyword.syntax}</code>
            </div>
            <div className="rounded-lg p-2.5 bg-[var(--bg-code)] border border-[var(--border-subtle)]">
              <span className="text-[10px] font-mono uppercase text-[var(--text-muted)] block mb-1">Example</span>
              <pre className="text-xs text-[#70D6B0] whitespace-pre-wrap">{activeKeyword.example}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Separated Terminal Output */}
      {(expectedOutput || execResult || execError) && (
        <div className="grid md:grid-cols-2 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          {expectedOutput && (
            <div className="p-3.5 border-b md:border-b-0 md:border-r border-[var(--border-subtle)]">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                Expected Output
              </div>
              <pre className="font-mono text-xs text-[#70D6B0] whitespace-pre-wrap">{expectedOutput}</pre>
            </div>
          )}

          <div className="p-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                <Play className="w-3 h-3 text-[#6488FF]" />
                Actual Output
              </span>
              {execResult && (
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                    execResult.status === 'Accepted'
                      ? 'bg-[#70D6B0]/10 text-[#70D6B0] border-[#70D6B0]/30'
                      : 'bg-[#F87171]/10 text-[#F87171] border-[#F87171]/30'
                  }`}
                >
                  {execResult.status} · {execResult.executionTimeMs}ms
                </span>
              )}
            </div>

            {execError && <pre className="font-mono text-xs text-[#F87171] whitespace-pre-wrap">{execError}</pre>}
            {!execResult && !execError && (
              <p className="text-xs text-[var(--text-muted)] font-mono">Click "Run Code" to execute in sandbox.</p>
            )}
            {execResult && (
              <div className="space-y-1.5">
                {execResult.stdout && (
                  <pre className="font-mono text-xs text-[var(--text-primary)] whitespace-pre-wrap">
                    {execResult.stdout}
                  </pre>
                )}
                {execResult.compileOutput && (
                  <pre className="font-mono text-xs text-[#F0A36B] whitespace-pre-wrap">
                    [Compilation Error] {execResult.compileOutput}
                  </pre>
                )}
                {execResult.stderr && (
                  <pre className="font-mono text-xs text-[#F87171] whitespace-pre-wrap">
                    [Runtime Error] {execResult.stderr}
                  </pre>
                )}
                {!execResult.stdout && !execResult.compileOutput && !execResult.stderr && (
                  <span className="text-xs text-[var(--text-muted)] font-mono">(Process exited cleanly with no output)</span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
