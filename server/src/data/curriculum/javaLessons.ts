import { javaBeginnerLessons } from './javaBeginnerLessons.js';
import { javaIntermediateLessons } from './javaIntermediateLessons.js';
import { javaAdvancedLessons } from './javaAdvancedLessons.js';
import { LessonSeed } from './types.js';

export const javaLessons: LessonSeed[] = [
  ...javaBeginnerLessons,
  ...javaIntermediateLessons,
  ...javaAdvancedLessons
];
