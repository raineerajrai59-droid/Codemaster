import { env } from '../config/env.js';

export interface TutorRequestInput {
  prompt: string;
  language?: 'java' | 'python' | 'c';
  level?: 'beginner' | 'intermediate' | 'advanced';
  code?: string;
  errorOutput?: string;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
}

export interface TutorResponse {
  reply: string;
  provider: string;
  hintsGiven: boolean;
}

function buildSystemPrompt(level: string, language?: string): string {
  return [
    'You are CodeMaster AI Tutor, a supportive senior programming educator.',
    `Adapt your explanation clearly to a ${level} student${language ? ` working in ${language.toUpperCase()}` : ''}.`,
    'Pedagogical rules:',
    '1. Use simple, crystal-clear English with real-world analogies when introducing concepts.',
    '2. If the student is debugging or asks for help solving an exercise, give progressive HINTS and explain the root cause first—do NOT dump the full copy-paste solution unless they explicitly ask to verify after attempting.',
    '3. If code is provided, walk through relevant lines and explain any error messages clearly.',
    '4. If asked for practice questions, generate 2–3 tailored mini-exercises with expected outputs.',
    '5. Keep responses structured with clean Markdown headings and short code blocks.'
  ].join('\n');
}

function buildUserContent(input: TutorRequestInput): string {
  const parts: string[] = [`Student question: ${input.prompt}`];
  if (input.code?.trim()) {
    parts.push(`\nAttached ${input.language || 'source'} code:\n\`\`\`${input.language || ''}\n${input.code}\n\`\`\``);
  }
  if (input.errorOutput?.trim()) {
    parts.push(`\nObserved compiler/runtime error:\n\`\`\`\n${input.errorOutput}\n\`\`\``);
  }
  return parts.join('\n');
}

async function callGeminiApi(systemPrompt: string, input: TutorRequestInput): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(env.geminiModel)}:generateContent?key=${encodeURIComponent(env.geminiApiKey)}`;
  const contents = [
    ...(input.history || []).slice(-6).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    })),
    {
      role: 'user',
      parts: [{ text: buildUserContent(input) }]
    }
  ];

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: { temperature: 0.4, maxOutputTokens: 900 }
    }),
    signal: AbortSignal.timeout(20_000)
  });

  if (!res.ok) {
    throw new Error(`Gemini API status ${res.status}`);
  }
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty Gemini response');
  return text;
}

async function callOpenAiApi(systemPrompt: string, input: TutorRequestInput): Promise<string> {
  const baseUrl = env.openaiBaseUrl.replace(/\/$/, '');
  const messages = [
    { role: 'system', content: systemPrompt },
    ...(input.history || []).slice(-6).map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: buildUserContent(input) }
  ];

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.openaiApiKey}`
    },
    body: JSON.stringify({
      model: env.openaiModel,
      messages,
      temperature: 0.4,
      max_tokens: 900
    }),
    signal: AbortSignal.timeout(20_000)
  });

  if (!res.ok) {
    throw new Error(`OpenAI API status ${res.status}`);
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error('Empty OpenAI response');
  return text;
}

/**
 * Intelligent pedagogical fallback analyzer when no external LLM API key is configured.
 * Inspects attached code, errors, and student questions to deliver structured hints & line-by-line breakdowns.
 */
function runPedagogicalCodeAnalyzer(input: TutorRequestInput): string {
  const q = input.prompt.toLowerCase();
  const lang = input.language || (q.includes('python') ? 'python' : q.includes('java') ? 'java' : q.includes('c ') || q.includes('pointers') ? 'c' : 'python');
  const level = input.level || 'beginner';
  const code = input.code?.trim() || '';
  const err = input.errorOutput?.trim() || '';

  const diagnostics: string[] = [];

  if (code || err) {
    const combined = `${code}\n${err}`;
    if (/NullPointerException/i.test(combined) || (/null/i.test(code) && lang === 'java')) {
      diagnostics.push('**Null Reference Risk:** Check where a reference variable could be `null` before calling `.trim()`, `.length()`, or another method. Add a guard like `if (obj == null) return ...;` first.');
    }
    if (/ArrayIndexOutOfBounds|index.*out of range|<= .*\.length/i.test(combined)) {
      diagnostics.push('**Off-by-One Array Bounds:** Remember zero-based indexing! Valid indices run from `0` to `length - 1`. Look closely at `<=` vs `<` in your loop condition.');
    }
    if (/IndentationError|unexpected indent/i.test(combined)) {
      diagnostics.push('**Python Indentation:** Ensure all statements inside an `if`, `for`, `while`, or `def` block align cleanly with 4 spaces (never mix tabs and spaces).');
    }
    if (/SyntaxError|';' expected|expected ';'/i.test(combined)) {
      diagnostics.push('**Syntax / Missing Delimiter:** Check the line *above* the reported error too—missing `;` in Java/C, unclosed quotes, or missing `:` at the end of Python `if/for/def` headers are common triggers.');
    }
    if (lang === 'java' && /==\s*["']|equals/.test(code) && !/\.equals\(/.test(code)) {
      diagnostics.push('**Java String Comparison Hint:** `==` compares memory references, not text characters. Try `.equals(...)` instead!');
    }
    if (lang === 'c' && /scanf\s*\([^,]+,\s*[A-Za-z_][A-Za-z0-9_]*\s*\)/.test(code) && !/&/.test(code)) {
      diagnostics.push('**C `scanf` Address Hint:** `scanf` needs the memory address (`&variable`) so it can store input into your scalar variable.');
    }
    if (/Time Limit Exceeded/i.test(combined) || (/while\s*\(/.test(code) && !/--|\+\+|-=|\+=|break|return/.test(code))) {
      diagnostics.push('**Loop Termination Hint:** Verify that the variable tested in your `while` condition actually moves toward the stopping condition on every iteration.');
    }
    if (/StackOverflowError|RecursionError/i.test(combined)) {
      diagnostics.push('**Recursion Base Case:** Every recursive function needs a stopping condition (base case) checked *before* the recursive call, and each call must shrink the input toward it.');
    }
  }

  // Handle line-by-line requests
  if (q.includes('line by line') && code) {
    const lines = code.split('\n').slice(0, 12);
    const walkthrough = lines
      .map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return `- **Line ${i + 1}:** Blank spacing line for readability.`;
        if (trimmed.startsWith('//') || trimmed.startsWith('#')) return `- **Line ${i + 1}:** Comment note ignored by compiler/interpreter.`;
        if (trimmed.includes('main(')) return `- **Line ${i + 1}:** \`${trimmed}\` — Program entry point where execution begins.`;
        if (trimmed.includes('for ') || trimmed.includes('while ')) return `- **Line ${i + 1}:** \`${trimmed}\` — Loop header controlling repetition.`;
        if (trimmed.includes('if ') || trimmed.includes('elif ')) return `- **Line ${i + 1}:** \`${trimmed}\` — Conditional branch checking a true/false rule.`;
        if (trimmed.includes('return ')) return `- **Line ${i + 1}:** \`${trimmed}\` — Exits the function and sends the result back.`;
        if (trimmed.includes('print') || trimmed.includes('System.out')) return `- **Line ${i + 1}:** \`${trimmed}\` — Outputs formatted text to the console.`;
        return `- **Line ${i + 1}:** \`${trimmed}\` — Executes variable/state operation in sequence.`;
      })
      .join('\n');

    return `### Line-by-Line Walkthrough (${lang.toUpperCase()} · ${level})\n\n${walkthrough}${
      diagnostics.length ? `\n\n### Hints Spotted\n${diagnostics.map((d) => `- ${d}`).join('\n')}` : ''
    }`;
  }

  // Handle practice question generation
  if (q.includes('practice') || q.includes('similar') || q.includes('question')) {
    return `### Tailored Practice Exercises (${lang.toUpperCase()} · ${level})\n\n1. **Warmup Trace:** Write a small ${lang.toUpperCase()} snippet that loops from \`1\` to \`10\` and sums only the even numbers (Expected output: \`30\`).\n2. **Edge-Case Guard:** Modify a helper function to return \`0\` safely when passed an empty list/array or \`0\` input instead of crashing.\n3. **Mini Debug Challenge:** Spot what fails if you compare two strings with \`==\` in Java or C instead of \`.equals()\` / \`strcmp()\`.\n\n*Paste your attempt here anytime and I will review it with step-by-step hints!*`;
  }

  // Handle pointer explanations
  if (q.includes('pointer')) {
    return `### Understanding Pointers in C (${level} explanation)\n\n**Simple Idea:** Every variable sits at a numbered house address in RAM.\n- \`int x = 42;\` puts \`42\` inside a house.\n- \`&x\` asks *"What is the street address of \`x\`?"*\n- \`int *p = &x;\` writes that street address into pointer variable \`p\`.\n- \`*p = 99;\` follows the address inside \`p\` and changes \`x\` directly to \`99\`!\n\n**Analogy:** A pointer isn't the treasure—it's the GPS map leading directly to the treasure chest.\n\n**Golden Safety Rule:** Always initialize pointers (\`NULL\` or \`&var\`) and check \`if (p != NULL)\` before dereferencing \`*p\`.`;
  }

  // Handle diagnostic / debugging / general explanation
  if (diagnostics.length > 0) {
    return `### CodeMaster Hint & Diagnosis (${lang.toUpperCase()} · ${level})\n\nInstead of spoiling the whole answer, here are targeted clues from analyzing your code:\n\n${diagnostics
      .map((d, i) => `${i + 1}. ${d}`)
      .join('\n')}\n\n**Next Step:** Try updating the highlighted logic and click **Run Code** again. Share the updated output if you'd like the next hint!`;
  }

  return `### CodeMaster Tutor (${lang.toUpperCase()} · ${level})\n\nGreat question! Let's break **"${input.prompt}"** down clearly:\n\n- **Core Principle:** Focus first on *what data goes in*, *how state changes step by step*, and *what edge cases could break assumptions* (empty input, \`0\`, negative values, or off-by-one boundaries).\n- **Debugging Tip:** Add a quick print statement right before the failing line to inspect the variable's actual value vs what you expected.\n\n${
    code
      ? 'I can see your attached code snippet! Ask me *"Explain this program line by line"* or paste the exact error message from the console for targeted step-by-step hints.'
      : 'Tip: Paste a Java, Python, or C snippet in the Code Context box (or attach any error message) so I can analyze it line by line with you!'
  }`;
}

export async function generateTutorReply(input: TutorRequestInput): Promise<TutorResponse> {
  const level = input.level || 'beginner';
  const systemPrompt = buildSystemPrompt(level, input.language);

  if (env.geminiApiKey) {
    try {
      const reply = await callGeminiApi(systemPrompt, input);
      return { reply, provider: `Gemini (${env.geminiModel})`, hintsGiven: true };
    } catch (err) {
      console.warn('[AI Tutor] Gemini call failed, falling back cleanly:', err);
    }
  }

  if (env.openaiApiKey) {
    try {
      const reply = await callOpenAiApi(systemPrompt, input);
      return { reply, provider: `OpenAI (${env.openaiModel})`, hintsGiven: true };
    } catch (err) {
      console.warn('[AI Tutor] OpenAI call failed, falling back cleanly:', err);
    }
  }

  const reply = runPedagogicalCodeAnalyzer(input);
  return {
    reply,
    provider: 'CodeMaster Pedagogical Analyzer (Local Mode)',
    hintsGiven: true
  };
}
