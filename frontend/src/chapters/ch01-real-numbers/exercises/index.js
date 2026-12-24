import { EXERCISE_1_1 } from './ex1_1.js';
import { EXERCISE_1_2 } from './ex1_2.js';
import { EXERCISE_1_3 } from './ex1_3.js';
import { EXERCISE_1_4 } from './ex1_4.js';
import { CH01_EXEMPLAR_EXERCISES } from '../exemplar/index.js';

export const CH01_EXERCISES = [EXERCISE_1_1, EXERCISE_1_2, EXERCISE_1_3, EXERCISE_1_4];

export const ALL_EXERCISES_AND_EXEMPLAR = [...CH01_EXERCISES, ...CH01_EXEMPLAR_EXERCISES];

export const ALL_CH01_QUESTIONS = CH01_EXERCISES.flatMap((ex) =>
  ex.items.map((item) => ({ ...item, exerciseSlug: ex.slug, exerciseCode: ex.code }))
);

export const ALL_CH01_COMBINED_QUESTIONS = ALL_EXERCISES_AND_EXEMPLAR.flatMap((ex) =>
  ex.items.map((item) => ({ ...item, exerciseSlug: ex.slug, exerciseCode: ex.code }))
);

export function getExerciseBySlug(slug) {
  return ALL_EXERCISES_AND_EXEMPLAR.find((ex) => ex.slug === slug);
}

export function getQuestion(exerciseSlug, questionCode) {
  const ex = getExerciseBySlug(exerciseSlug);
  if (!ex) return null;
  const idx = ex.items.findIndex((item) => item.code === questionCode);
  if (idx === -1) return null;
  return {
    exercise: ex,
    question: ex.items[idx],
    prevQuestion: idx > 0 ? ex.items[idx - 1] : null,
    nextQuestion: idx < ex.items.length - 1 ? ex.items[idx + 1] : null,
  };
}
