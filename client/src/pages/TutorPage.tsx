import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Bot, Code2, Send, Trash2, User as UserIcon } from 'lucide-react';
import { Button } from '../components/ui/Primitives';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../lib/api';
import { Language } from '../types';

interface TutorMsg {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  language?: string | null;
  codeContext?: string;
  provider?: string;
}

const PRESET_PROMPTS = [
  'Explain this Java code',
  'Why is my Python program showing an error?',
  'Explain pointers in C',
  'Give me hints for this problem',
  'Explain this program line by line',
  'Generate similar practice questions'
];

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx} className="font-semibold text-[var(--text-primary)]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-[var(--bg-code)] border border-[var(--border-subtle)] font-mono text-[11px] text-[#70D6B0]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{renderInlineMarkdown(part.slice(1, -1))}</em>;
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedTutorMarkdown({ content }: { content: string }) {
  const blocks = content.split(/(```[\s\S]*?```)/g);
  return (
    <div className="space-y-2 leading-relaxed">
      {blocks.map((block, bIdx) => {
        if (block.startsWith('```') && block.endsWith('```')) {
          const codeBody = block.replace(/^```[a-zA-Z]*\n?/, '').replace(/```$/, '');
          return (
            <pre key={bIdx} className="p-3 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)] font-mono text-xs text-[#70D6B0] overflow-x-auto">
              {codeBody}
            </pre>
          );
        }
        return (
          <div key={bIdx} className="space-y-1.5">
            {block.split('\n').map((line, lIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={lIdx} className="h-1" />;
              if (trimmed.startsWith('### ')) {
                return <h4 key={lIdx} className="font-display font-bold text-sm text-[#6488FF] pt-1">{renderInlineMarkdown(trimmed.slice(4))}</h4>;
              }
              if (trimmed.startsWith('## ')) {
                return <h3 key={lIdx} className="font-display font-bold text-base text-[#A78BFA] pt-1">{renderInlineMarkdown(trimmed.slice(3))}</h3>;
              }
              if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                return (
                  <div key={lIdx} className="flex items-start gap-2 pl-1">
                    <span className="text-[#70D6B0] font-bold">•</span>
                    <span>{renderInlineMarkdown(trimmed.slice(2))}</span>
                  </div>
                );
              }
              return <p key={lIdx}>{renderInlineMarkdown(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

export function TutorPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const location = useLocation();
  const prefill = (location.state as { language?: Language; code?: string; errorOutput?: string; prompt?: string } | null) || null;

  const [messages, setMessages] = useState<TutorMsg[]>([]);
  const [prompt, setPrompt] = useState(prefill?.prompt || '');
  const [language, setLanguage] = useState<Language>(prefill?.language || user?.preferredLanguage || 'python');
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>(user?.skillLevel || 'beginner');
  const [code, setCode] = useState(prefill?.code || '');
  const [errorOutput, setErrorOutput] = useState(prefill?.errorOutput || '');
  const [showCodeBox, setShowCodeBox] = useState(Boolean(prefill?.code || prefill?.errorOutput));
  const [sending, setSending] = useState(false);

  useEffect(() => {
    apiRequest<{ messages: TutorMsg[] }>('/tutor/history')
      .then((res) => setMessages(res.messages))
      .catch(() => undefined);
  }, []);

  const sendMessage = async (textOverride?: string) => {
    const query = (textOverride ?? prompt).trim();
    if (!query || sending) return;

    const tempUserMsg: TutorMsg = {
      id: Date.now(),
      role: 'user',
      content: query,
      language,
      codeContext: code
    };
    setMessages((prev) => [...prev, tempUserMsg]);
    if (!textOverride) setPrompt('');
    setSending(true);

    try {
      const res = await apiRequest<{ message: TutorMsg }>('/tutor/chat', {
        method: 'POST',
        body: JSON.stringify({
          prompt: query,
          language,
          level,
          code: code || undefined,
          errorOutput: errorOutput || undefined
        })
      });
      setMessages((prev) => [...prev, res.message]);
    } catch (err) {
      notify({ title: 'Tutor unavailable', message: err instanceof Error ? err.message : '', variant: 'error' });
    } finally {
      setSending(false);
    }
  };

  const handleClear = async () => {
    await apiRequest('/tutor/clear', { method: 'DELETE' });
    setMessages([]);
    notify({ title: 'Conversation cleared', variant: 'info' });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-5">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA]">
            PEDAGOGICAL MENTOR
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">AI Programming Tutor</h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Hint-first error analysis, line-by-line explanations, and tailored practice exercises.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select value={language} onChange={(e) => setLanguage(e.target.value as Language)} className="px-2.5 py-1.5 rounded-lg cm-surface text-xs">
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="c">C</option>
          </select>
          <select value={level} onChange={(e) => setLevel(e.target.value as any)} className="px-2.5 py-1.5 rounded-lg cm-surface text-xs">
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
          <Button size="sm" variant="ghost" onClick={handleClear}>
            <Trash2 className="w-3.5 h-3.5" /> Clear
          </Button>
        </div>
      </header>

      <div className="flex flex-wrap gap-1.5">
        {PRESET_PROMPTS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => sendMessage(preset)}
            className="px-3 py-1.5 rounded-lg cm-surface text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {preset}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-5 items-start">
        <div className={`${showCodeBox ? 'lg:col-span-7' : 'lg:col-span-12'} min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col h-[560px]`}>
          <div className="flex-1 overflow-y-auto space-y-4 p-4">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[var(--text-muted)] space-y-2">
                <Bot className="w-8 h-8 text-[#6488FF]" />
                <p className="text-sm font-semibold text-[var(--text-primary)]">Ask a question or attach your code</p>
                <p className="text-xs max-w-md">
                  Select a quick prompt above or paste Java, Python, or C code for step-by-step guidance.
                </p>
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5 text-[#6488FF]" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-xs sm:text-sm space-y-1.5 ${
                    m.role === 'user'
                      ? 'bg-[#6488FF]/15 border border-[#6488FF]/35 text-[var(--text-primary)]'
                      : 'bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  {m.role === 'assistant' ? (
                    <FormattedTutorMarkdown content={m.content} />
                  ) : (
                    <pre className="whitespace-pre-wrap font-sans leading-relaxed">{m.content}</pre>
                  )}
                  {m.provider && (
                    <span className="font-mono text-[10px] text-[var(--text-muted)] block pt-1">
                      {m.provider}
                    </span>
                  )}
                </div>

                {m.role === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                    <UserIcon className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e: React.FormEvent) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex flex-col sm:flex-row gap-2"
          >
            <Button type="button" size="sm" variant="secondary" onClick={() => setShowCodeBox((s) => !s)}>
              <Code2 className="w-3.5 h-3.5 text-[#6488FF]" />
              {showCodeBox ? 'Hide Code' : 'Attach Code'}
            </Button>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask about errors, pointers, loops, OOP..."
              className="flex-1 px-3.5 py-2 rounded-lg cm-surface text-sm focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40"
            />
            <Button type="submit" loading={sending}>
              <Send className="w-3.5 h-3.5" /> Ask
            </Button>
          </form>
        </div>

        {showCodeBox && (
          <div className="lg:col-span-5 min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3 h-[560px] flex flex-col">
            <h2 className="font-display font-bold text-sm flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#6488FF]" /> Attached Code &amp; Error Context
            </h2>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste Java, Python, or C source code here..."
              className="flex-1 p-3 rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)] font-mono text-xs resize-none focus:outline-none"
            />
            <textarea
              value={errorOutput}
              onChange={(e) => setErrorOutput(e.target.value)}
              rows={4}
              placeholder="Optional compiler or runtime error..."
              className="p-3 rounded-lg bg-[var(--bg-code)] border border-[#F87171]/30 font-mono text-xs text-[#F87171] resize-none focus:outline-none"
            />
          </div>
        )}
      </div>
    </div>
  );
}
