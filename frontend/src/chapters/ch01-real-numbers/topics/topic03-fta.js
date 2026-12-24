export const topic03Fta = {
  slug: 'fundamental-theorem-of-arithmetic',
  sectionCode: '1.3',
  title: 'Fundamental Theorem of Arithmetic',
  visualKey: 'prime-tree',
  accent: '#A78BFA',
  whatIsIt:
    'The Fundamental Theorem of Arithmetic says every composite number can be broken down into prime numbers in ONE unique way (ignoring the order you write them).',
  whyWeUseIt:
    'Prime numbers are like the LEGO bricks of math. Once you break numbers into primes, finding HCF, LCM, checking trailing zeros, and solving meeting-time problems become super easy.',
  howItWorks:
    'Keep dividing the number by the smallest prime (2, 3, 5, 7, 11…) until only primes remain. For HCF, take common primes with the SMALLEST power. For LCM, take ALL primes with the GREATEST power.',
  dailyExample:
    'Take 12. You can split it as 2 × 6 or 3 × 4, and both end up giving the exact same prime bricks: 2 × 2 × 3 (2² × 3). No matter who splits 12, the prime bricks never change!',
  keyFormula: '\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b',
  pointsToRemember: [
    'Prime numbers have exactly 2 factors: 1 and themselves (2, 3, 5, 7, 11…).',
    'Composite numbers have more than 2 factors (4, 6, 8, 9, 12…).',
    '1 is neither prime nor composite.',
    'HCF × LCM = product of the two numbers (only works directly for TWO numbers, not three!).',
    'A number ends in 0 ONLY if its prime factors include BOTH 2 and 5.',
  ],
};
