import { KeywordExplanation, Language } from '../types';

export type TokenCategory =
  | 'keyword'
  | 'type'
  | 'variable'
  | 'function'
  | 'string'
  | 'comment'
  | 'operator'
  | 'number'
  | 'plain';

export interface CodeToken {
  text: string;
  category: TokenCategory;
  keywordInfo?: KeywordExplanation;
}

const KEYWORDS_BY_LANG: Record<Language, Set<string>> = {
  java: new Set([
    'public', 'private', 'protected', 'class', 'interface', 'abstract', 'extends', 'implements',
    'static', 'final', 'void', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case',
    'default', 'break', 'continue', 'new', 'this', 'super', 'try', 'catch', 'finally', 'throw',
    'throws', 'import', 'package', 'synchronized', 'enum', 'true', 'false', 'null', 'instanceof'
  ]),
  python: new Set([
    'def', 'return', 'class', 'if', 'elif', 'else', 'for', 'while', 'break', 'continue', 'pass',
    'import', 'from', 'as', 'try', 'except', 'finally', 'raise', 'with', 'lambda', 'yield',
    'async', 'await', 'in', 'is', 'not', 'and', 'or', 'True', 'False', 'None', 'global', 'nonlocal'
  ]),
  c: new Set([
    'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue',
    'struct', 'union', 'enum', 'typedef', 'sizeof', 'const', 'static', 'extern', 'auto', 'register',
    'volatile', 'NULL'
  ])
};

const TYPES_BY_LANG: Record<Language, Set<string>> = {
  java: new Set([
    'int', 'double', 'float', 'long', 'short', 'byte', 'char', 'boolean', 'String',
    'Integer', 'Double', 'Boolean', 'List', 'ArrayList', 'LinkedList', 'Set', 'HashSet',
    'LinkedHashSet', 'Map', 'HashMap', 'Queue', 'Deque', 'ArrayDeque', 'Scanner', 'URI',
    'Path', 'Files', 'Thread', 'Runnable', 'Stream', 'Object', 'Exception', 'Runtime'
  ]),
  python: new Set([
    'int', 'float', 'str', 'bool', 'list', 'tuple', 'set', 'dict', 'bytes', 'object',
    'Exception', 'ValueError', 'TypeError', 'ZeroDivisionError', 'KeyError', 'Path', 'Counter', 'ABC'
  ]),
  c: new Set([
    'int', 'char', 'float', 'double', 'void', 'short', 'long', 'signed', 'unsigned',
    'size_t', 'FILE', 'Node', 'TreeNode', 'Student', 'Learner', 'Point', 'Rect', 'Variant', 'Job'
  ])
};

export const FALLBACK_KEYWORDS: Record<string, KeywordExplanation> = {
  public: {
    keyword: 'public',
    meaning: 'Access modifier making classes, methods, or fields visible across the whole program.',
    whyUsed: 'Required on the main class and main() method so the JVM can invoke your program.',
    syntax: 'public class Main { ... }',
    example: 'public static void main(String[] args) {}'
  },
  static: {
    keyword: 'static',
    meaning: 'Belongs to the class itself rather than an individual object instance.',
    whyUsed: 'Lets main() and utility methods run without instantiating an object first.',
    syntax: 'static returnType name() { ... }',
    example: 'static int count = 0;'
  },
  void: {
    keyword: 'void',
    meaning: 'Indicates a method/function returns no value (or takes no arguments in C).',
    whyUsed: 'Makes the function contract explicit when performing an action like printing.',
    syntax: 'void greet() { ... }',
    example: 'public static void greet() { System.out.println("Hi"); }'
  },
  class: {
    keyword: 'class',
    meaning: 'Defines a blueprint bundling data fields and behavior methods.',
    whyUsed: 'Core organizational structure for objects in Java and Python.',
    syntax: 'class Name { ... }',
    example: 'class Student { String name; }'
  },
  return: {
    keyword: 'return',
    meaning: 'Exits the current function/method and optionally sends a result back to the caller.',
    whyUsed: 'Hands computed values back for storage or signals exit status (0 = success in C).',
    syntax: 'return value;',
    example: 'return a + b;'
  },
  def: {
    keyword: 'def',
    meaning: 'Declares a reusable function in Python.',
    whyUsed: 'Packages reusable logic with parameters and return values.',
    syntax: 'def name(params):',
    example: 'def square(x):\n    return x * x'
  },
  for: {
    keyword: 'for',
    meaning: 'Loop keyword iterating a counted range or over collection elements.',
    whyUsed: 'Automates repetition cleanly over arrays, lists, and ranges.',
    syntax: 'for (init; cond; step) / for item in seq:',
    example: 'for i in range(5): print(i)'
  },
  while: {
    keyword: 'while',
    meaning: 'Repeats a code block while its condition remains true.',
    whyUsed: 'Ideal when iteration count depends on runtime conditions.',
    syntax: 'while (condition) { ... }',
    example: 'while (n > 0) n--;'
  },
  if: {
    keyword: 'if',
    meaning: 'Conditional branch executing only when the test condition is true.',
    whyUsed: 'Enables decision-making and edge-case guards.',
    syntax: 'if (cond) { ... }',
    example: 'if (x > 0) { ... }'
  },
  else: {
    keyword: 'else',
    meaning: 'Fallback branch executed when preceding if/elif conditions are false.',
    whyUsed: 'Ensures alternative logic runs cleanly.',
    syntax: 'else { ... }',
    example: 'if (x > 0) ... else ...'
  },
  int: {
    keyword: 'int',
    meaning: 'Whole-number integer data type (typically 32-bit signed).',
    whyUsed: 'Stores counts, indices, scores, and arithmetic integers.',
    syntax: 'int count = 10;',
    example: 'int total = 42;'
  },
  double: {
    keyword: 'double',
    meaning: '64-bit double-precision floating-point decimal type.',
    whyUsed: 'Stores averages, ratios, and scientific decimals accurately.',
    syntax: 'double avg = 9.5;',
    example: 'double area = 3.14 * r * r;'
  },
  struct: {
    keyword: 'struct',
    meaning: 'Composite record grouping multiple variables under one type in C.',
    whyUsed: 'Models linked list nodes, points, and structured records.',
    syntax: 'struct Point { int x; int y; };',
    example: 'typedef struct { int xp; } User;'
  },
  sizeof: {
    keyword: 'sizeof',
    meaning: 'Compile-time operator returning the byte size of a C type or variable.',
    whyUsed: 'Crucial for portable malloc() calls and array length formulas.',
    syntax: 'sizeof(type)',
    example: 'malloc(n * sizeof(int))'
  },
  yield: {
    keyword: 'yield',
    meaning: 'Pauses a Python generator and emits one value lazily.',
    whyUsed: 'Streams large sequences without filling RAM.',
    syntax: 'yield item',
    example: 'for i in range(3): yield i'
  },
  async: {
    keyword: 'async',
    meaning: 'Marks a Python function as an asynchronous coroutine.',
    whyUsed: 'Enables concurrent non-blocking I/O with await.',
    syntax: 'async def fetch(): ...',
    example: 'async def main(): await task()'
  },
  await: {
    keyword: 'await',
    meaning: 'Suspends a coroutine until the awaited task completes.',
    whyUsed: 'Writes clean asynchronous code without callback nesting.',
    syntax: 'res = await coro()',
    example: 'await asyncio.sleep(0.1)'
  }
};

/**
 * Tokenizes a single line of Java, Python, or C code into semantic color categories.
 */
export function tokenizeLine(
  line: string,
  language: Language,
  dictionary: Record<string, KeywordExplanation> = {}
): CodeToken[] {
  const tokens: CodeToken[] = [];
  const keywords = KEYWORDS_BY_LANG[language];
  const types = TYPES_BY_LANG[language];

  let i = 0;
  const n = line.length;

  const lookupKeyword = (word: string): KeywordExplanation | undefined => {
    return dictionary[word] || FALLBACK_KEYWORDS[word];
  };

  while (i < n) {
    const ch = line[i];

    // Comments
    if ((language === 'python' && ch === '#') || (language !== 'python' && ch === '/' && line[i + 1] === '/')) {
      tokens.push({ text: line.slice(i), category: 'comment' });
      break;
    }

    // C Preprocessor directive line (#include, #define, etc.)
    if (language === 'c' && ch === '#' && line.slice(0, i).trim() === '') {
      const match = line.slice(i).match(/^#[a-zA-Z_]+/);
      if (match) {
        tokens.push({ text: match[0], category: 'keyword' });
        i += match[0].length;
        continue;
      }
    }

    // Strings & chars
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < n) {
        if (line[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ text: line.slice(i, j), category: 'string' });
      i = j;
      continue;
    }

    // Whitespace
    if (/\s/.test(ch)) {
      let j = i + 1;
      while (j < n && /\s/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j), category: 'plain' });
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[0-9._xXa-fA-FlLfF]/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j), category: 'number' });
      i = j;
      continue;
    }

    // Identifiers / Keywords / Types / Functions
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_$]/.test(line[j])) j++;
      const word = line.slice(i, j);

      // Look ahead for '(' to identify function/method calls
      let k = j;
      while (k < n && line[k] === ' ') k++;
      const isCall = line[k] === '(';

      if (keywords.has(word)) {
        tokens.push({
          text: word,
          category: 'keyword',
          keywordInfo: lookupKeyword(word)
        });
      } else if (types.has(word)) {
        tokens.push({
          text: word,
          category: 'type',
          keywordInfo: lookupKeyword(word)
        });
      } else if (isCall) {
        tokens.push({ text: word, category: 'function' });
      } else {
        tokens.push({ text: word, category: 'variable' });
      }
      i = j;
      continue;
    }

    // Multi-char operators
    const two = line.slice(i, i + 2);
    if (['==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '->', '::', '**', '//', '<<', '>>'].includes(two)) {
      tokens.push({ text: two, category: 'operator' });
      i += 2;
      continue;
    }

    // Single-char operators
    if ('+-*/%=<>!&|^~?:'.includes(ch)) {
      tokens.push({ text: ch, category: 'operator' });
      i++;
      continue;
    }

    // Punctuation
    tokens.push({ text: ch, category: 'plain' });
    i++;
  }

  return tokens;
}
