import { cBeginnerLessons } from './cBeginnerLessons.js';
import { cIntermediateLessons } from './cIntermediateLessons.js';
import { cAdvancedLessons } from './cAdvancedLessons.js';
import { LessonSeed } from './types.js';

export const cLessons: LessonSeed[] = [
  ...cBeginnerLessons,
  ...cIntermediateLessons,
  ...cAdvancedLessons
];
