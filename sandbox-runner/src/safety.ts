export type SupportedLanguage = 'java' | 'python' | 'c';

export interface SafetyResult {
  safe: boolean;
  reason?: string;
}

const COMMON_DANGEROUS_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  {
    pattern: /\b(Runtime\.getRuntime|ProcessBuilder|java\.lang\.Process)\b/i,
    reason: 'Spawning OS processes is disabled inside the educational sandbox.'
  },
  {
    pattern: /\b(java\.net\.Socket|ServerSocket|URLConnection|HttpClient)\b/i,
    reason: 'Raw outbound network sockets are disabled inside the educational sandbox.'
  },
  {
    pattern: /\b(os\.system|os\.popen|os\.exec|os\.spawn|subprocess|pty\.spawn)\b/,
    reason: 'OS shell execution modules are blocked inside the educational sandbox.'
  },
  {
    pattern: /\b(__import__\s*\(\s*['"](os|subprocess|socket|ctypes|shutil)['"]\s*\))/,
    reason: 'Dynamic import of restricted system modules is blocked in the sandbox.'
  },
  {
    pattern: /\bimport\s+(subprocess|socket|ctypes|multiprocessing|http\.client|urllib\.request)\b/,
    reason: 'System/network module imports are blocked inside the educational sandbox.'
  },
  {
    pattern: /\bfrom\s+(subprocess|socket|ctypes)\s+import\b/,
    reason: 'System/network module imports are blocked inside the educational sandbox.'
  },
  {
    pattern: /\b(system|popen|execl|execv|execve|fork|vfork)\s*\(/,
    reason: 'System process execution calls are disabled inside the educational sandbox.'
  },
  {
    pattern: /#\s*include\s*<\s*(windows\.h|winsock2\.h|sys\/socket\.h|unistd\.h)\s*>/i,
    reason: 'Low-level OS/network headers are restricted inside the educational sandbox.'
  }
];

/**
 * Validates source code against sandbox policy before creating an isolated execution workspace.
 */
export function validateCodeSafety(language: SupportedLanguage, code: string): SafetyResult {
  if (!code || !code.trim()) {
    return { safe: false, reason: 'Source code cannot be empty.' };
  }
  if (Buffer.byteLength(code, 'utf8') > 65_536) {
    return { safe: false, reason: 'Source code exceeds the 64 KB sandbox limit.' };
  }

  for (const rule of COMMON_DANGEROUS_PATTERNS) {
    if (rule.pattern.test(code)) {
      return { safe: false, reason: rule.reason };
    }
  }

  if (language === 'python' && /\bopen\s*\(\s*['"](\/|\\|[A-Za-z]:)/.test(code)) {
    return { safe: false, reason: 'Absolute filesystem access is restricted in the sandbox.' };
  }

  return { safe: true };
}
