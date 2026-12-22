import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, Play, Terminal } from 'lucide-react';
import { SmartCodeViewer } from '../components/code/SmartCodeViewer';
import { Button } from '../components/ui/Primitives';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../lib/api';
import { tokenizeLine } from '../lib/syntaxTokenizer';
import { Language } from '../types';

const HERO_TABS: Record<
  Language,
  { file: string; runtime: string; lines: string[]; output: string; elapsed: string }
> = {
  python: {
    file: 'binary_search.py',
    runtime: 'Python 3.12',
    lines: [
      'def search(nums, target):',
      '    lo, hi = 0, len(nums) - 1',
      '    while lo <= hi:',
      '        mid = (lo + hi) // 2',
      '        if nums[mid] == target:',
      '            return mid',
      '        if nums[mid] < target:',
      '            lo = mid + 1',
      '        else:',
      '            hi = mid - 1',
      '    return -1',
      '',
      'print("Found at index:", search([2, 8, 14, 21, 35], 21))'
    ],
    output: 'Found at index: 3',
    elapsed: '38ms'
  },
  java: {
    file: 'StreamPipeline.java',
    runtime: 'JDK 23',
    lines: [
      'import java.util.*;',
      '',
      'public class Main {',
      '    public static void main(String[] args) {',
      '        List<Integer> scores = List.of(68, 92, 85, 74, 96);',
      '        double avg = scores.stream()',
      '            .filter(s -> s >= 80)',
      '            .mapToInt(Integer::intValue)',
      '            .average().orElse(0);',
      '        System.out.printf("Honors Avg: %.1f%n", avg);',
      '    }',
      '}'
    ],
    output: 'Honors Avg: 91.0',
    elapsed: '142ms'
  },
  c: {
    file: 'pointer_swap.c',
    runtime: 'GCC C11',
    lines: [
      '#include <stdio.h>',
      '',
      'void swap(int *a, int *b) {',
      '    int tmp = *a;',
      '    *a = *b;',
      '    *b = tmp;',
      '}',
      '',
      'int main(void) {',
      '    int x = 14, y = 42;',
      '    swap(&x, &y);',
      '    printf("x=%d, y=%d\\n", x, y);',
      '    return 0;',
      '}'
    ],
    output: 'x=42, y=14',
    elapsed: '29ms'
  }
};

const LANGUAGE_TRACKS = [
  {
    lang: 'java' as Language,
    slug: 'java-programming',
    name: 'Java',
    tagline: 'Strongly-typed object architecture, Collections, Concurrency & JVM.',
    levels: '33 lessons · 3 modules',
    accent: '#F0A36B',
    surfaceTint: 'bg-[#1A1B1F]',
    topics: ['OOP & Interfaces', 'Collections & Streams', 'Multithreading', 'JVM Memory'],
    sample: `interface Payable { void pay(int cents); }\nclass Card implements Payable {\n    public void pay(int c) { System.out.println(c); }\n}`
  },
  {
    lang: 'python' as Language,
    slug: 'python-programming',
    name: 'Python',
    tagline: 'Expressive syntax, comprehensions, async I/O, APIs & data pipelines.',
    levels: '31 lessons · 3 modules',
    accent: '#6488FF',
    surfaceTint: 'bg-[#151821]',
    topics: ['Comprehensions & Generators', 'Decorators & ABCs', 'AsyncIO', 'SQLite & Testing'],
    sample: `async def fetch_scores(users):\n    return {u: len(u) * 10 for u in users}`
  },
  {
    lang: 'c' as Language,
    slug: 'c-programming',
    name: 'C',
    tagline: 'Direct memory control, pointers, structs, dynamic allocation & DS.',
    levels: '33 lessons · 3 modules',
    accent: '#70D6B0',
    surfaceTint: 'bg-[#15181C]',
    topics: ['Pointers & Arithmetic', 'malloc / free Safety', 'Linked Lists & BSTs', 'Bitwise Ops'],
    sample: `typedef struct Node {\n    int val;\n    struct Node *next;\n} Node;`
  }
];

export function LandingPage() {
  const { user } = useAuth();
  const [heroLang, setHeroLang] = useState<Language>('python');
  const [activeTrack, setActiveTrack] = useState<Language>('java');
  const [debugChoice, setDebugChoice] = useState<number | null>(null);
  const [stats, setStats] = useState({
    lessonsCount: 97,
    debuggingCount: 18,
    challengesCount: 13,
    quizzesCount: 110
  });

  useEffect(() => {
    apiRequest<typeof stats>('/public/stats')
      .then(setStats)
      .catch(() => undefined);
  }, []);

  const currentHero = HERO_TABS[heroLang];
  const selectedTrack = LANGUAGE_TRACKS.find((t) => t.lang === activeTrack) || LANGUAGE_TRACKS[0];

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="cm-subtle-grid border-b border-[var(--border-subtle)] py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6488FF] font-semibold">
              THE DEVELOPER LEARNING PLATFORM
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]">
              Stop memorizing code.
              <span className="block text-[var(--text-secondary)] mt-1">
                Start understanding it.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-md">
              Learn Java, Python and C through practical lessons, interactive coding and real debugging challenges.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to={user ? '/dashboard' : '/register'}>
                <Button size="lg">
                  {user ? 'Continue Learning' : 'Start Learning'}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/courses">
                <Button size="lg" variant="secondary">
                  Explore Courses
                </Button>
              </Link>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[var(--text-muted)]">
              <span>{stats.lessonsCount} structured lessons</span>
              <span>{stats.debuggingCount} debugging labs</span>
              <span>Isolated sandbox</span>
            </div>
          </div>

          {/* Right Column: Realistic IDE Window */}
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-code)] shadow-2xl">
              {/* Editor Tab Bar */}
              <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-1 overflow-x-auto max-w-full">
                  {(['python', 'java', 'c'] as Language[]).map((lang) => {
                    const active = heroLang === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setHeroLang(lang)}
                        className={`px-3 py-1 rounded-md text-xs font-mono whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[var(--bg-code)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                        }`}
                      >
                        {HERO_TABS[lang].file}
                      </button>
                    );
                  })}
                </div>
                <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                  <span>{currentHero.runtime}</span>
                  <Link
                    to="/playground"
                    className="inline-flex items-center gap-1 text-[#70D6B0] hover:underline ml-2"
                  >
                    <Play className="w-3 h-3 fill-current" /> Open IDE
                  </Link>
                </div>
              </div>

              {/* Syntax-Highlighted Source Lines */}
              <div className="py-3.5 px-2 font-mono text-[12.5px] leading-6 overflow-x-auto min-h-[296px]">
                {currentHero.lines.map((line, idx) => {
                  const tokens = tokenizeLine(line, heroLang);
                  return (
                    <div key={idx} className="flex items-start px-2 hover:bg-[var(--bg-surface)]/50">
                      <span className="w-8 shrink-0 select-none text-right pr-3 text-[var(--text-muted)] text-xs border-r border-[var(--border-subtle)] mr-3">
                        {idx + 1}
                      </span>
                      <span className="whitespace-pre">
                        {tokens.length === 0 ? ' ' : tokens.map((tok, tIdx) => (
                          <span
                            key={tIdx}
                            className={
                              tok.category === 'keyword'
                                ? 'text-[var(--tok-keyword)] font-semibold'
                                : tok.category === 'type'
                                  ? 'text-[var(--tok-type)]'
                                  : tok.category === 'function'
                                    ? 'text-[var(--tok-function)]'
                                    : tok.category === 'string'
                                      ? 'text-[var(--tok-string)]'
                                      : tok.category === 'comment'
                                        ? 'text-[var(--tok-comment)] italic'
                                        : tok.category === 'operator'
                                          ? 'text-[var(--tok-operator)]'
                                          : tok.category === 'number'
                                            ? 'text-[var(--tok-number)]'
                                            : 'text-[var(--text-primary)]'
                            }
                          >
                            {tok.text}
                          </span>
                        ))}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Terminal Execution Strip */}
              <div className="px-4 py-3 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Terminal className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                  <code className="text-xs font-mono text-[#70D6B0] truncate">{currentHero.output}</code>
                </div>
                <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                  exit 0 · {currentHero.elapsed}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPACT SOCIAL PROOF METRICS BAR */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            [String(stats.lessonsCount), 'Structured lessons across 3 tracks'],
            [String(stats.debuggingCount), 'Test-verified debugging labs'],
            [String(stats.challengesCount), 'Algorithm & data structure drills'],
            ['100%', 'Isolated Judge0 / sandbox runs']
          ].map(([metric, caption]) => (
            <div key={caption} className="space-y-0.5">
              <div className="font-display text-2xl font-bold text-[var(--text-primary)]">{metric}</div>
              <div className="text-xs text-[var(--text-muted)]">{caption}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PROGRAMMING LANGUAGE SHOWCASE (Editorial Split Layout) */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2">
            THREE COMPLETE TRACKS
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Focused paths from syntax to systems engineering.
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Selector Column */}
          <div className="lg:col-span-5 min-w-0 flex flex-col divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-xl overflow-hidden bg-[var(--bg-surface)]">
            {LANGUAGE_TRACKS.map((track) => {
              const isSelected = activeTrack === track.lang;
              return (
                <button
                  key={track.lang}
                  type="button"
                  onClick={() => setActiveTrack(track.lang)}
                  className={`text-left p-5 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                    isSelected ? 'bg-[var(--bg-secondary)]' : 'hover:bg-[var(--bg-secondary)]/50'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: track.accent }}
                      />
                      <span className="font-display font-bold text-base text-[var(--text-primary)]">
                        {track.name}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {track.levels}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {track.tagline}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                      isSelected ? 'text-[var(--text-primary)] translate-x-0.5' : 'text-[var(--text-muted)]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-7 min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <span
                    className="text-xs font-mono uppercase tracking-wider font-semibold"
                    style={{ color: selectedTrack.accent }}
                  >
                    {selectedTrack.name} Curriculum
                  </span>
                  <h3 className="font-display text-xl font-bold mt-0.5">
                    Beginner · Intermediate · Advanced
                  </h3>
                </div>
                <Link to={`/courses/${selectedTrack.slug}`}>
                  <Button size="sm" variant="secondary">
                    View Syllabus <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                {selectedTrack.topics.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-2 text-xs sm:text-sm text-[var(--text-secondary)] py-1"
                  >
                    <Check className="w-3.5 h-3.5 shrink-0" style={{ color: selectedTrack.accent }} />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-[var(--bg-code)] border border-[var(--border-subtle)] p-4">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                Representative Idiom
              </div>
              <pre className="font-mono text-xs text-[var(--text-primary)] leading-6 overflow-x-auto">
                {selectedTrack.sample}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW LEARNING WORKS (Architectural 4-Step Pipeline) */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2">
                PEDAGOGICAL WORKFLOW
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">How learning works</h2>
            </div>
            <Link to="/courses" className="text-xs font-mono text-[#6488FF] hover:underline">
              Browse all 97 lessons →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-[var(--border-subtle)] rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {[
              ['01', 'Plain-English Concepts', 'Every topic begins with clear intuition, real analogies, and syntax structure.'],
              ['02', 'Keyword Inspection', 'Click any highlighted keyword directly inside code blocks to inspect semantics.'],
              ['03', 'Sandboxed Execution', 'Modify and run real Java, Python, and C programs with separated compiler output.'],
              ['04', 'Test-Driven Debugging', 'Diagnose failing programs against hidden test cases using progressive hints.']
            ].map(([step, title, body]) => (
              <div key={step} className="p-5 space-y-2">
                <span className="font-mono text-xs font-semibold text-[#6488FF]">{step}</span>
                <h3 className="font-display font-semibold text-base text-[var(--text-primary)]">{title}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE LESSON PREVIEW & DEBUGGING CHALLENGE PREVIEW */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 min-w-0 space-y-4">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA]">
              INTERACTIVE LESSON PREVIEW
            </span>
            <h2 className="font-display text-2xl font-bold">
              Inspect tokens. Execute live code.
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Click <code className="font-mono text-[#A78BFA]">static</code> or{' '}
              <code className="font-mono text-[#A78BFA]">for</code> below, or run the code in our sandbox.
            </p>
          </div>
          <SmartCodeViewer
            title="Accumulator Method Example"
            language="java"
            initialCode={`public class Main {\n    // Click 'static' or 'for' to inspect\n    static int sumTo(int n) {\n        int total = 0;\n        for (int i = 1; i <= n; i++) {\n            total += i;\n        }\n        return total;\n    }\n    public static void main(String[] args) {\n        System.out.println("Sum 1..5 = " + sumTo(5));\n    }\n}`}
            expectedOutput="Sum 1..5 = 15"
          />
        </div>

        {/* Debugging Challenge Preview */}
        <div className="lg:col-span-5 min-w-0 space-y-4">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0A36B]">
              DEBUGGING CHALLENGE PREVIEW
            </span>
            <h2 className="font-display text-2xl font-bold">Spot the boundary bug</h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Can you catch why this C loop triggers undefined behavior on the final iteration?
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono">
              <span>array_bounds.c</span>
              <span className="text-[#F0A36B]">C · Beginner</span>
            </div>

            <pre className="p-4 bg-[var(--bg-code)] font-mono text-xs leading-6 overflow-x-auto border-b border-[var(--border-subtle)]">
              <span className="text-[var(--tok-type)]">int</span> nums[3] = {'{'}10, 20, 30{'}'};{'\n'}
              <span className="text-[var(--tok-keyword)]">for</span> (<span className="text-[var(--tok-type)]">int</span> i = 0; i <span className="text-[#F87171] font-semibold">&lt;=</span> 3; i++) {'{\n'}
              {'    '}printf(<span className="text-[var(--tok-string)]">"%d "</span>, nums[i]);{'\n'}
              {'}'}
            </pre>

            <div className="p-4 space-y-2">
              {[
                'Missing #include <math.h> header',
                'Off-by-one: i <= 3 reads out-of-bounds nums[3]',
                'printf cannot output integers inside a loop'
              ].map((option, idx) => {
                const chosen = debugChoice === idx;
                const correct = idx === 1;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setDebugChoice(idx)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                      chosen
                        ? correct
                          ? 'bg-[#70D6B0]/10 border-[#70D6B0]/40 text-[#70D6B0]'
                          : 'bg-[#F87171]/10 border-[#F87171]/40 text-[#F87171]'
                        : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}

              {debugChoice !== null && (
                <p className="text-xs text-[var(--text-secondary)] pt-1">
                  {debugChoice === 1
                    ? 'Correct. Zero-indexed arrays of length 3 end at index 2 (use i < 3).'
                    : 'Look at the stopping condition when i reaches 3.'}
                </p>
              )}

              <div className="pt-2">
                <Link to="/debugging">
                  <Button variant="secondary" size="sm" className="w-full">
                    Enter Debugging Arena <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LEARNING EXPERIENCE HIGHLIGHTS */}
      <section
        id="features"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 min-w-0 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              ENGINEERED FOR RETENTION
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Built like a studio, not a slide deck.
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Every module connects explanation, code execution, debugging, and spaced assessment.
            </p>
          </div>

          <div className="lg:col-span-8 min-w-0 grid sm:grid-cols-2 gap-x-8 gap-y-7">
            {[
              [
                'Three-Column Study Workspace',
                'Navigate modules on the left, read comfortable line-width prose in the center, and jump via live TOC and keywords on the right.'
              ],
              [
                'Separated Compiler & Runtime Panes',
                'Never confuse a syntax typo with a runtime crash—compilation diagnostics and stderr render distinctly from stdout.'
              ],
              [
                'Hint-First AI Programming Tutor',
                'Paste code or compiler errors to get level-adapted hints and line-by-line explanations instead of spoiler dumps.'
              ],
              [
                'Persistent Mastery & Certificates',
                'Track real learning hours, debugging accuracy, streaks, XP, and unlockable course completion certificates.'
              ]
            ].map(([title, desc]) => (
              <div key={title} className="border-l-2 border-[var(--border-subtle)] pl-4 space-y-1.5">
                <h3 className="font-display font-semibold text-base text-[var(--text-primary)]">{title}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="border-t border-[var(--border-subtle)] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Ready to write code you actually understand?
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Start free with 97 lessons across Java, Python, and C.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link to={user ? '/dashboard' : '/register'}>
              <Button size="lg">
                Start Learning <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. MINIMAL FOOTER */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <span className="font-display font-semibold text-[var(--text-primary)]">CodeMaster</span>
            <span>·</span>
            <span>Learn. Code. Debug. Master.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/courses" className="hover:text-[var(--text-primary)]">Courses</Link>
            <Link to="/playground" className="hover:text-[var(--text-primary)]">Code Editor</Link>
            <Link to="/debugging" className="hover:text-[var(--text-primary)]">Debugging</Link>
            <Link to="/challenges" className="hover:text-[var(--text-primary)]">Challenges</Link>
            <Link to="/quizzes" className="hover:text-[var(--text-primary)]">Quizzes</Link>
            <Link to="/leaderboard" className="hover:text-[var(--text-primary)]">Leaderboard</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
