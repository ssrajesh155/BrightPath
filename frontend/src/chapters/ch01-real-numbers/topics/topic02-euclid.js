export const topic02Euclid = {
  slug: 'euclids-division-lemma',
  sectionCode: '1.2',
  title: "Euclid's Division Lemma",
  visualKey: 'euclid-blocks',
  accent: '#6366F1',
  whatIsIt:
    "Euclid's Division Lemma is just a formal way to write normal division: when you divide a big positive number a by a smaller number b, you get a quotient q and a remainder r.",
  whyWeUseIt:
    'We use it to find the HCF (Highest Common Factor) of even very large numbers quickly without listing all their factors. It also helps prove patterns about odd, even, square, and cube numbers.',
  howItWorks:
    'Divide a by b. If remainder r is 0, then b is the HCF. If r is not 0, replace a with b and b with r, then divide again. Keep repeating until the remainder becomes 0 — the last divisor is the HCF!',
  dailyExample:
    'Suppose you have 17 chocolates and pack them into boxes of 5. You fill 3 full boxes (q = 3) and 2 chocolates are left over (r = 2). Notice 17 = 5 × 3 + 2, and the leftover 2 is always smaller than box size 5.',
  keyFormula: 'a = bq + r, \\quad 0 \\le r < b',
  pointsToRemember: [
    'a is the dividend, b is the divisor, q is the quotient, and r is the remainder.',
    'The remainder r is ALWAYS non-negative and strictly smaller than divisor b.',
    "Euclid's Division Algorithm means repeating this lemma until r = 0.",
    'The divisor at the step where r = 0 is the HCF of the original two numbers.',
    'Even numbers look like 2q; odd numbers look like 2q + 1.',
  ],
};
