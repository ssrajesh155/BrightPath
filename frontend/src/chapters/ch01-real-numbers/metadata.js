/**
 * Single source of truth for Chapter 1 metadata on the frontend.
 * Mirrors backend Flyway seed V2__seed_ch01_real_numbers.sql.
 */
export const CHAPTER_01 = {
  slug: 'real-numbers',
  chapterNumber: 1,
  subject: 'Mathematics',
  classLevel: 10,
  title: 'Real Numbers',
  edition: 'NCERT Full Edition (Topics 1.1–1.5, Exercises 1.1–1.4)',
  summary:
    'See how every number is built from prime blocks, how Euclid’s division finds HCF, why some square roots are irrational, and when fractions end cleanly as decimals.',
  stats: {
    topics: 5,
    exercises: 4,
    questions: 18,
    solvableItems: 46,
  },
  topics: [
    {
      sectionCode: '1.1',
      slug: 'introduction-to-real-numbers',
      title: 'Introduction to Real Numbers',
      visualLabel: '3D Number Universe & Line',
      accent: '#22D3EE',
      shortDesc: 'How Natural, Whole, Integer, Rational, and Irrational numbers fit together.',
    },
    {
      sectionCode: '1.2',
      slug: 'euclids-division-lemma',
      title: "Euclid's Division Lemma",
      visualLabel: '3D Block-Packing & Remainder Tray',
      accent: '#6366F1',
      shortDesc: 'Divide any two positive integers step by step to find HCF effortlessly.',
    },
    {
      sectionCode: '1.3',
      slug: 'fundamental-theorem-of-arithmetic',
      title: 'Fundamental Theorem of Arithmetic',
      visualLabel: '3D Prime Factor Tree',
      accent: '#A78BFA',
      shortDesc: 'Every composite number splits into one unique set of prime building blocks.',
    },
    {
      sectionCode: '1.4',
      slug: 'revisiting-irrational-numbers',
      title: 'Revisiting Irrational Numbers',
      visualLabel: 'Contradiction Balance Scale',
      accent: '#F43F5E',
      shortDesc: 'Prove why numbers like √2 and √5 can never be written as simple fractions.',
    },
    {
      sectionCode: '1.5',
      slug: 'decimal-expansions',
      title: 'Rational Numbers & Decimal Expansions',
      visualLabel: '2×5 Pair Machine & Loop Gear',
      accent: '#F59E0B',
      shortDesc: 'Spot terminating vs repeating decimals without doing long division.',
    },
  ],
  exercises: [
    {
      code: '1.1',
      slug: 'exercise-1-1',
      title: "Euclid's Division Algorithm",
      questions: 5,
      items: 7,
      accent: '#6366F1',
    },
    {
      code: '1.2',
      slug: 'exercise-1-2',
      title: 'Fundamental Theorem of Arithmetic',
      questions: 7,
      items: 15,
      accent: '#A78BFA',
    },
    {
      code: '1.3',
      slug: 'exercise-1-3',
      title: 'Revisiting Irrational Numbers',
      questions: 3,
      items: 5,
      accent: '#F43F5E',
    },
    {
      code: '1.4',
      slug: 'exercise-1-4',
      title: 'Decimal Expansions of Rationals',
      questions: 3,
      items: 19,
      accent: '#F59E0B',
    },
  ],
};
