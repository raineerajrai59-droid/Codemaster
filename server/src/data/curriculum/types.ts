export type Language = 'java' | 'python' | 'c';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface ConceptItem {
  term: string;
  definition: string;
}

export interface LineExplanation {
  line: number;
  code: string;
  explanation: string;
}

export interface KeywordExplanation {
  keyword: string;
  meaning: string;
  whyUsed: string;
  syntax: string;
  example: string;
}

export interface PracticalExercise {
  title: string;
  prompt: string;
  starterCode: string;
  expectedOutput: string;
  hint: string;
}

export interface LessonDebuggingExercise {
  title: string;
  prompt: string;
  buggyCode: string;
  expectedOutput: string;
  hint: string;
  bugExplanation: string;
  solutionCode: string;
}

export interface LessonQuizQuestion {
  questionType: 'mcq' | 'output_prediction' | 'find_error' | 'fill_blank';
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface LessonSeed {
  slug: string;
  title: string;
  language: Language;
  difficulty: Difficulty;
  moduleSlug: string;
  moduleTitle: string;
  estimatedMinutes: number;
  xpReward: number;
  introduction: string;
  simpleExplanation: string;
  realLifeAnalogy: string;
  concepts: ConceptItem[];
  syntaxExplanation: string;
  codeExample: {
    title: string;
    code: string;
    expectedOutput: string;
    explanation: string;
  };
  lineByLine: LineExplanation[];
  keywords: KeywordExplanation[];
  expectedOutput: string;
  commonMistakes: string[];
  practicalExercise: PracticalExercise;
  debuggingExercise: LessonDebuggingExercise;
  quizQuestions: LessonQuizQuestion[];
  revisionNotes: string[];
}
