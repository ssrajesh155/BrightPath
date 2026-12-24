import { topic01Intro } from './topic01-intro.js';
import { topic02Euclid } from './topic02-euclid.js';
import { topic03Fta } from './topic03-fta.js';
import { topic04Irrationals } from './topic04-irrationals.js';
import { topic05Decimals } from './topic05-decimals.js';

export const CH01_TOPICS = [
  topic01Intro,
  topic02Euclid,
  topic03Fta,
  topic04Irrationals,
  topic05Decimals,
];

export function getTopicBySlug(slug) {
  return CH01_TOPICS.find((t) => t.slug === slug);
}
