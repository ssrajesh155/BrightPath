export const topic05Decimals = {
  slug: 'decimal-expansions',
  sectionCode: '1.5',
  title: 'Revisiting Rational Numbers & Their Decimal Expansions',
  visualKey: 'decimal-conveyor',
  accent: '#F59E0B',
  whatIsIt:
    'Every rational number p/q becomes either a TERMINATING decimal (ends cleanly, like 0.25) or a NON-TERMINATING REPEATING decimal (repeats forever, like 0.333…).',
  whyWeUseIt:
    'Instead of wasting time doing huge long divisions, you can just inspect the denominator q in 5 seconds and instantly know whether the decimal stops or loops forever!',
  howItWorks:
    'First simplify p/q to lowest terms (cancel common factors!). Then break denominator q into primes. If q contains ONLY 2s and/or 5s (like 2ⁿ5ᵐ), each (2, 5) pair makes a 10 — so it TERMINATES! If ANY other prime (like 3, 7, 11, 13) stays in q, it REPEATS forever.',
  dailyExample:
    'Money uses base 10 (= 2 × 5). Splitting ₹1 among 2, 4, or 5 friends gives clean amounts (₹0.50, ₹0.25, ₹0.20). Splitting ₹1 among 3 friends gives ₹0.3333… forever because 3 does not divide 10!',
  keyFormula: 'q = 2^n \\times 5^m \\iff \\text{Terminating Decimal}',
  pointsToRemember: [
    'ALWAYS reduce p/q to lowest terms FIRST (example: 6/15 simplifies to 2/5, so it terminates!).',
    'q = 2ⁿ × 5ᵐ (where n, m ≥ 0) → terminating decimal.',
    'The number of decimal places equals max(n, m) — the bigger power of 2 or 5.',
    'Any other prime factor remaining in q → non-terminating repeating decimal.',
    'Non-terminating AND non-repeating decimals (like 0.101001000…) are IRRATIONAL.',
  ],
};
