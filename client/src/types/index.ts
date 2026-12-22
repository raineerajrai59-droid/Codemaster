export type Language = 'java' | 'python' | 'c';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'student' | 'admin';
  avatarColor: string;
  bio: string;
  preferredLanguage: Language;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  dailyGoalMinutes: number;
  xp: number;
  level: number;
  levelTitle: string;
  currentStreak: number;
  longestStreak: number;
  totalLearningMinutes: number;
  createdAt?: string;
}

export interface CourseSummary {
  id: number;
  slug: string;
  title: string;
  language: Language;
  subtitle: string;
  description: string;
  icon: string;
  accentColor: string;
  estimatedHours: number;
  totalLessons: number;
  completedLessons: number;
  progressPercent: number;
  breakdown: {
    beginner: number;
    intermediate: number;
    advanced: number;
  };
}

export interface KeywordExplanation {
  keyword: string;
  meaning: string;
  whyUsed: string;
  syntax: string;
  example: string;
}

export interface LessonDetail {
  id: number;
  slug: string;
  title: string;
  language: Language;
  difficulty: Difficulty;
  moduleTitle: string;
  courseSlug: string;
  courseTitle: string;
  estimatedMinutes: number;
  xpReward: number;
  introduction: string;
  simpleExplanation: string;
  realLifeAnalogy: string;
  concepts: Array<{ term: string; definition: string }>;
  syntaxExplanation: string;
  lineByLine: Array<{ line: number; code: string; explanation: string }>;
  keywords: KeywordExplanation[];
  keywordDictionary: Record<string, KeywordExplanation>;
  expectedOutput: string;
  commonMistakes: string[];
  practicalExercise: {
    title: string;
    prompt: string;
    starterCode: string;
    expectedOutput: string;
    hint: string;
  };
  debuggingExercise: {
    title: string;
    prompt: string;
    buggyCode: string;
    expectedOutput: string;
    hint: string;
    bugExplanation: string;
    solutionCode: string;
  };
  revisionNotes: string[];
  codeExamples: Array<{
    id: number;
    title: string;
    language: Language;
    code: string;
    expectedOutput: string;
    explanation: string;
    isPrimary: boolean;
  }>;
  quizQuestions: Array<{
    id: number;
    questionType: 'mcq' | 'output_prediction' | 'find_error' | 'fill_blank';
    prompt: string;
    codeSnippet: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  }>;
  progress: {
    completed: boolean;
    practicalCompleted: boolean;
    debuggingCompleted: boolean;
    bookmarked: boolean;
  };
  prevLesson: { id: number; slug: string; title: string } | null;
  nextLesson: { id: number; slug: string; title: string } | null;
}

export interface ExecutionResult {
  status: 'Accepted' | 'Wrong Answer' | 'Compilation Error' | 'Runtime Error' | 'Time Limit Exceeded' | 'Security Blocked';
  stdout: string;
  stderr: string;
  compileOutput: string;
  exitCode: number | null;
  executionTimeMs: number;
  engine: string;
}

export interface EvaluationSummary {
  overallStatus: ExecutionResult['status'];
  passedTests: number;
  totalTests: number;
  executionTimeMs: number;
  stdout: string;
  stderr: string;
  compileOutput: string;
  engine: string;
  results: Array<{
    testCaseId: number;
    passed: boolean;
    isHidden: boolean;
    input: string;
    expectedOutput: string;
    actualOutput: string;
    status: string;
    error: string;
    executionTimeMs: number;
  }>;
}
