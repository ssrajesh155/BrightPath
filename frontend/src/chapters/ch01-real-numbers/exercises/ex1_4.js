// Data-driven generator ensures all 19 verified items in Exercise 1.4 stay mathematically exact
const Q1_DATA = [
  { key: 'i', num: 13, den: 3125, rNum: 13, rDen: 3125, denFactors: { 5: 5 }, factorLatex: '5^5', term: true, cancel: null, dec: '0.00416' },
  { key: 'ii', num: 17, den: 8, rNum: 17, rDen: 8, denFactors: { 2: 3 }, factorLatex: '2^3', term: true, cancel: null, dec: '2.125' },
  { key: 'iii', num: 64, den: 455, rNum: 64, rDen: 455, denFactors: { 5: 1, 7: 1, 13: 1 }, factorLatex: '5 \\times 7 \\times 13', term: false, cancel: null },
  { key: 'iv', num: 15, den: 1600, rNum: 3, rDen: 320, denFactors: { 2: 6, 5: 1 }, factorLatex: '2^6 \\times 5^1', term: true, cancel: 5, dec: '0.009375' },
  { key: 'v', num: 29, den: 343, rNum: 29, rDen: 343, denFactors: { 7: 3 }, factorLatex: '7^3', term: false, cancel: null },
  { key: 'vi', num: 23, den: 200, rNum: 23, rDen: 200, denFactors: { 2: 3, 5: 2 }, factorLatex: '2^3 \\times 5^2', term: true, cancel: null, dec: '0.115', displayDenLatex: '2^3 5^2' },
  { key: 'vii', num: 129, den: 5252187500, rNum: 129, rDen: 5252187500, denFactors: { 2: 2, 5: 7, 7: 5 }, factorLatex: '2^2 \\times 5^7 \\times 7^5', term: false, cancel: null, displayDenLatex: '2^2 5^7 7^5' },
  { key: 'viii', num: 6, den: 15, rNum: 2, rDen: 5, denFactors: { 5: 1 }, factorLatex: '5^1', term: true, cancel: 3, dec: '0.4' },
  { key: 'ix', num: 35, den: 50, rNum: 7, rDen: 10, denFactors: { 2: 1, 5: 1 }, factorLatex: '2^1 \\times 5^1', term: true, cancel: 5, dec: '0.7' },
  { key: 'x', num: 77, den: 210, rNum: 11, rDen: 30, denFactors: { 2: 1, 3: 1, 5: 1 }, factorLatex: '2 \\times 3 \\times 5', term: false, cancel: 7 },
];

const q1Items = Q1_DATA.map((d) => {
  const fracLatex = `\\frac{${d.num}}{${d.displayDenLatex || d.den}}`;
  const rFracLatex = `\\frac{${d.rNum}}{${d.displayDenLatex || d.rDen}}`;
  const extraPrimes = Object.keys(d.denFactors).filter((p) => p !== '2' && p !== '5');

  const steps = [
    {
      title: d.cancel ? `Simplify first (cancel ${d.cancel})` : 'Check if already in lowest terms',
      formulaLatex: d.cancel ? `${fracLatex} = ${rFracLatex}` : `${fracLatex} \\text{ (already coprime)}`,
      explanation: d.cancel
        ? `ALWAYS cancel common factors first! Both top and bottom divide by ${d.cancel}.`
        : 'Numerator and denominator share no common factor other than 1.',
    },
    {
      title: 'Prime factorise denominator q',
      formulaLatex: `q = ${d.factorLatex}`,
      explanation: 'Look ONLY at the prime blocks inside the simplified denominator.',
    },
    {
      title: 'Check the 2ⁿ × 5ᵐ rule',
      formulaLatex: d.term
        ? `q = ${d.factorLatex} \\;\\text{(only 2s and/or 5s)}`
        : `\\text{Extra prime(s): } ${extraPrimes.join(', ')}`,
      explanation: d.term
        ? 'No unwanted primes! Every factor can pair up cleanly into powers of 10.'
        : `Contains prime ${extraPrimes.join(' and ')} (not 2 or 5), so it will loop forever!`,
    },
  ];

  return {
    code: `1.4-q1-${d.key}`,
    label: `Q1 (${d.key})`,
    parentQuestion: 'Q1. Without long division, state terminating or non-terminating repeating:',
    questionText: `State whether ${d.num}/${d.displayDenLatex ? d.displayDenLatex.replaceAll(' ', '·') : d.den} is terminating or non-terminating repeating.`,
    questionLatex: fracLatex,
    simpleMeaning: 'Inspect the simplified denominator to decide if the decimal stops or repeats forever.',
    requiredConcept: 'Theorem 1.5–1.7: After reducing p/q, terminating iff q = 2ⁿ × 5ᵐ.',
    visualType: 'decimal-conveyor',
    visualConfig: {
      mode: 'classify',
      num: d.num,
      den: d.den,
      rNum: d.rNum,
      rDen: d.rDen,
      cancel: d.cancel,
      denFactors: d.denFactors,
      terminating: d.term,
    },
    steps,
    finalAnswer: d.term ? 'Terminating decimal expansion' : 'Non-terminating repeating decimal expansion',
    finalAnswerLatex: d.term ? '\\text{Terminating}' : '\\text{Non-terminating repeating}',
    practice: {
      prompt: 'Type "terminating" or "repeating":',
      placeholder: 'terminating / repeating',
      acceptedAnswers: d.term ? ['terminating'] : ['repeating', 'non-terminating repeating', 'non-terminating'],
      hint: d.cancel ? `First cancel ${d.cancel} from top and bottom!` : `Factorise ${d.rDen} into primes.`,
    },
  };
});

const Q2_CALC = {
  i: { addPrime: 2, addPow: 5, mul: 32, targetPow: 5, topProd: 416, tenVal: '100000' },
  ii: { addPrime: 5, addPow: 3, mul: 125, targetPow: 3, topProd: 2125, tenVal: '1000' },
  iv: { addPrime: 5, addPow: 5, mul: 3125, targetPow: 6, topProd: 9375, tenVal: '1000000' },
  vi: { addPrime: 5, addPow: 1, mul: 5, targetPow: 3, topProd: 115, tenVal: '1000' },
  viii: { addPrime: 2, addPow: 1, mul: 2, targetPow: 1, topProd: 4, tenVal: '10' },
  ix: { addPrime: null, addPow: 0, mul: 1, targetPow: 1, topProd: 7, tenVal: '10' },
};

const q2Items = Q1_DATA.filter((d) => d.term).map((d) => {
  const c = Q2_CALC[d.key];
  const fracLatex = `\\frac{${d.num}}{${d.displayDenLatex || d.den}}`;
  const rFracLatex = `\\frac{${d.rNum}}{${d.factorLatex}}`;

  return {
    code: `1.4-q2-${d.key}`,
    label: `Q2 (${d.key})`,
    parentQuestion: 'Q2. Write down the decimal expansions of terminating rationals from Q1:',
    questionText: `Find the decimal expansion of ${d.num}/${d.displayDenLatex ? d.displayDenLatex.replaceAll(' ', '·') : d.den}.`,
    questionLatex: fracLatex,
    simpleMeaning: 'Make the denominator a power of 10 (10, 100, 1000…) by matching 2s and 5s!',
    requiredConcept: 'Multiply numerator and denominator by missing powers of 2 or 5 to form 10ᵏ.',
    visualType: 'decimal-conveyor',
    visualConfig: {
      mode: 'expand',
      num: d.num,
      den: d.den,
      rNum: d.rNum,
      rDen: d.rDen,
      cancel: d.cancel,
      denFactors: d.denFactors,
      terminating: true,
      addPrime: c.addPrime,
      addPow: c.addPow,
      targetPow: c.targetPow,
      topProd: c.topProd,
      dec: d.dec,
    },
    steps: [
      {
        title: d.cancel ? `Reduce fraction (÷${d.cancel}) & factor q` : 'Factor denominator q',
        formulaLatex: `${fracLatex} = ${rFracLatex}`,
        explanation: `Simplified denominator factors cleanly into ${d.factorLatex}.`,
      },
      {
        title: c.addPrime ? `Match pairs — multiply top & bottom by ${c.addPrime}^${c.addPow}` : 'Already a perfect 10!',
        formulaLatex: c.addPrime
          ? `\\frac{${d.rNum} \\times ${c.addPrime}^{${c.addPow}}}{${d.factorLatex} \\times ${c.addPrime}^{${c.addPow}}} = \\frac{${d.rNum} \\times ${c.mul}}{10^{${c.targetPow}}}`
          : `\\frac{${d.rNum}}{2^1 \\times 5^1} = \\frac{7}{10}`,
        explanation: c.addPrime
          ? `Adding ${c.addPow} block(s) of ${c.addPrime} pairs every 2 with a 5 to form 10^${c.targetPow}.`
          : '2¹ × 5¹ already equals 10 — no extra multiplication needed!',
      },
      {
        title: 'Place the decimal point',
        formulaLatex: `\\frac{${c.topProd}}{${c.tenVal}} = ${d.dec}`,
        explanation: `Shift the decimal point ${c.targetPow} place(s) to the left from ${c.topProd}!`,
      },
    ],
    finalAnswer: `${d.dec}`,
    finalAnswerLatex: d.dec,
    practice: {
      prompt: `Enter the exact decimal value:`,
      placeholder: 'e.g. 0.125',
      acceptedAnswers: [d.dec],
      hint: `Convert to a fraction over ${c.tenVal}.`,
    },
  };
});

const q3Items = [
  {
    code: '1.4-q3-i',
    label: 'Q3 (i)',
    parentQuestion: 'Q3. Decide rational or not, and describe prime factors of q:',
    questionText: 'Is 43.123456789 rational? If yes, what can you say about the prime factors of q?',
    questionLatex: '43.123456789',
    simpleMeaning: 'The decimal stops after 9 digits — check what that tells us about the denominator q.',
    requiredConcept: 'A terminating decimal is rational and its reduced denominator has the form 2ⁿ × 5ᵐ.',
    visualType: 'decimal-pattern',
    visualConfig: { mode: 'terminating', text: '43.123456789' },
    steps: [
      { title: 'Observe the decimal ends!', formulaLatex: '43.123456789 \\text{ (stops at digit 9)}', explanation: 'It has a finite number of decimal digits — it hits a STOP wall!' },
      { title: 'Convert to p/q form', formulaLatex: '\\frac{43123456789}{10^9}', explanation: 'Any terminating decimal can be written cleanly as a fraction over a power of 10.' },
      { title: 'Factorise q', formulaLatex: '10^9 = 2^9 \\times 5^9', explanation: 'So it IS rational, and the prime factors of q are only 2 and/or 5!' },
    ],
    finalAnswer: 'Rational; prime factors of q are of the form 2ⁿ × 5ᵐ (only 2 or 5).',
    finalAnswerLatex: '\\text{Rational};\\quad q = 2^n 5^m',
    practice: { prompt: 'Is 43.123456789 rational or irrational?', placeholder: 'rational / irrational', acceptedAnswers: ['rational'], hint: 'Does the decimal end?' },
  },
  {
    code: '1.4-q3-ii',
    label: 'Q3 (ii)',
    parentQuestion: 'Q3. Decide rational or not, and describe prime factors of q:',
    questionText: 'Is 0.120120012000120000… rational?',
    questionLatex: '0.120120012000120000\\ldots',
    simpleMeaning: 'Check if the digits stop or form a repeating loop.',
    requiredConcept: 'Non-terminating AND non-repeating decimals are irrational.',
    visualType: 'decimal-pattern',
    visualConfig: { mode: 'non-repeating', text: '0.120120012000120000…' },
    steps: [
      { title: 'Check if it ends', formulaLatex: '\\ldots \\text{ (continues forever)}', explanation: 'The dots show it never stops (non-terminating).' },
      { title: 'Measure zero gaps between 12s', formulaLatex: '12\\underbrace{0}_{1}\\,12\\underbrace{00}_{2}\\,12\\underbrace{000}_{3}\\,12\\underbrace{0000}_{4}\\ldots', explanation: 'The gap grows every single time (1, 2, 3, 4 zeros) — so NO fixed block repeats!' },
      { title: 'Conclusion', formulaLatex: '\\text{Non-terminating, non-repeating} \\implies \\text{Irrational}', explanation: 'It cannot be written as p/q, so it is irrational.' },
    ],
    finalAnswer: 'Irrational (non-terminating and non-repeating).',
    finalAnswerLatex: '\\text{Irrational}',
    practice: { prompt: 'Is 0.120120012000120000… rational or irrational?', placeholder: 'rational / irrational', acceptedAnswers: ['irrational'], hint: 'Does the exact same block of digits repeat forever?' },
  },
  {
    code: '1.4-q3-iii',
    label: 'Q3 (iii)',
    parentQuestion: 'Q3. Decide rational or not, and describe prime factors of q:',
    questionText: 'Is 43.123456789 (with bar over 123456789) rational? What can you say about prime factors of q?',
    questionLatex: '43.\\overline{123456789}',
    simpleMeaning: 'The block 123456789 loops forever — decide rational or not, and describe q.',
    requiredConcept: 'Repeating decimals are rational, and reduced q contains at least one prime factor other than 2 or 5.',
    visualType: 'decimal-pattern',
    visualConfig: { mode: 'repeating', text: '43.123456789̄' },
    steps: [
      { title: 'Observe the repeating bar', formulaLatex: '43.\\overline{123456789} = 43.123456789123456789\\ldots', explanation: 'The exact same 9-digit block repeats endlessly!' },
      { title: 'Classify rational vs irrational', formulaLatex: '\\text{Non-terminating repeating} \\implies \\text{Rational}', explanation: 'Every repeating decimal CAN be written as a fraction p/q.' },
      { title: 'What about prime factors of q?', formulaLatex: 'q \\neq 2^n 5^m', explanation: 'Because it does NOT terminate, q must contain at least one prime factor OTHER than 2 and 5 (like 3, 7, 11…).' },
    ],
    finalAnswer: 'Rational; q has at least one prime factor other than 2 or 5.',
    finalAnswerLatex: '\\text{Rational};\\quad q \\text{ has prime factor(s) other than } 2, 5',
    practice: { prompt: 'Is 43.123456789 (bar) rational or irrational?', placeholder: 'rational / irrational', acceptedAnswers: ['rational'], hint: 'Repeating decimals are always ...' },
  },
];

export const EXERCISE_1_4 = {
  code: '1.4',
  slug: 'exercise-1-4',
  title: 'Decimal Expansions of Rationals',
  subtitle: 'Classify terminating vs repeating decimals, expand cleanly, and identify decimal patterns.',
  accent: '#F59E0B',
  items: [...q1Items, ...q2Items, ...q3Items],
};
