import { pythonBeginnerLessons } from './pythonBeginnerLessons.js';
import { pythonIntermediateLessons } from './pythonIntermediateLessons.js';
import { pythonAdvancedLessons } from './pythonAdvancedLessons.js';
import { LessonSeed } from './types.js';

export const pythonLessons: LessonSeed[] = [
  ...pythonBeginnerLessons,
  ...pythonIntermediateLessons,
  ...pythonAdvancedLessons
];
