export interface BadgeSeed {
  slug: string;
  title: string;
  description: string;
  icon: string;
  badgeColor: string;
  xpBonus: number;
  criteriaType: string;
  criteriaTarget: number;
}

export interface WeeklyChallengeSeed {
  slug: string;
  title: string;
  description: string;
  metricType: string;
  targetCount: number;
  xpBonus: number;
}

export const badgesSeed: BadgeSeed[] = [
  {
    slug: 'first-lesson',
    title: 'First Step',
    description: 'Complete your first interactive programming lesson.',
    icon: 'BookOpen',
    badgeColor: '#3b82f6',
    xpBonus: 50,
    criteriaType: 'lessons_completed',
    criteriaTarget: 1
  },
  {
    slug: 'curriculum-scholar',
    title: 'Curriculum Scholar',
    description: 'Complete 5 programming lessons across any language.',
    icon: 'GraduationCap',
    badgeColor: '#8b5cf6',
    xpBonus: 150,
    criteriaType: 'lessons_completed',
    criteriaTarget: 5
  },
  {
    slug: 'bug-hunter',
    title: 'Bug Hunter',
    description: 'Successfully fix and pass your first debugging challenge.',
    icon: 'Bug',
    badgeColor: '#06b6d4',
    xpBonus: 75,
    criteriaType: 'debugging_solved',
    criteriaTarget: 1
  },
  {
    slug: 'master-debugger',
    title: 'Master Debugger',
    description: 'Solve 5 debugging challenges with verified test cases.',
    icon: 'ShieldCheck',
    badgeColor: '#10b981',
    xpBonus: 200,
    criteriaType: 'debugging_solved',
    criteriaTarget: 5
  },
  {
    slug: 'problem-solver',
    title: 'Algorithm Solver',
    description: 'Get Accepted on your first coding challenge.',
    icon: 'Code2',
    badgeColor: '#f59e0b',
    xpBonus: 80,
    criteriaType: 'challenges_solved',
    criteriaTarget: 1
  },
  {
    slug: 'quiz-ace',
    title: 'Quiz Ace',
    description: 'Score 80% or higher on a topic assessment quiz.',
    icon: 'Award',
    badgeColor: '#ec4899',
    xpBonus: 100,
    criteriaType: 'high_quiz_score',
    criteriaTarget: 1
  },
  {
    slug: 'streak-starter',
    title: 'Consistency Spark',
    description: 'Build a 3-day learning streak on CodeMaster.',
    icon: 'Flame',
    badgeColor: '#f97316',
    xpBonus: 120,
    criteriaType: 'streak_days',
    criteriaTarget: 3
  },
  {
    slug: 'xp-titan',
    title: 'XP Titan',
    description: 'Earn 500+ total XP through lessons, debugging, and coding.',
    icon: 'Trophy',
    badgeColor: '#eab308',
    xpBonus: 250,
    criteriaType: 'total_xp',
    criteriaTarget: 500
  }
];

export const weeklyChallengesSeed: WeeklyChallengeSeed[] = [
  {
    slug: 'weekly-lessons-2',
    title: 'Weekly Explorer: Complete 2 Lessons',
    description: 'Finish any 2 Java, Python, or C lessons this week.',
    metricType: 'lessons_completed',
    targetCount: 2,
    xpBonus: 120
  },
  {
    slug: 'weekly-debug-3',
    title: 'Bug Squasher: Fix 3 Debugging Cases',
    description: 'Pass all test cases on 3 debugging questions this week.',
    metricType: 'debugging_solved',
    targetCount: 3,
    xpBonus: 180
  },
  {
    slug: 'weekly-challenges-2',
    title: 'Problem Solver: Solve 2 Challenges',
    description: 'Achieve Accepted status on 2 coding challenges this week.',
    metricType: 'challenges_solved',
    targetCount: 2,
    xpBonus: 200
  }
];
