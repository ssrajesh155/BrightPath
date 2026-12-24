import { EXEMPLAR_1_1 } from './ex1_1_mcq.js';
import { EXEMPLAR_1_2 } from './ex1_2_reasoning.js';
import { EXEMPLAR_1_3 } from './ex1_3_short.js';
import { EXEMPLAR_1_4 } from './ex1_4_long.js';
import { EXEMPLAR_SAMPLES } from './samples.js';

export const CH01_EXEMPLAR_EXERCISES = [
  EXEMPLAR_1_1,
  EXEMPLAR_1_2,
  EXEMPLAR_1_3,
  EXEMPLAR_1_4,
  EXEMPLAR_SAMPLES,
];

export const ALL_CH01_EXEMPLAR_QUESTIONS = CH01_EXEMPLAR_EXERCISES.flatMap((ex) =>
  ex.items.map((item) => ({ ...item, exerciseSlug: ex.slug, exerciseCode: ex.code }))
);
