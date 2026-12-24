export const topic04Irrationals = {
  slug: 'revisiting-irrational-numbers',
  sectionCode: '1.4',
  title: 'Revisiting Irrational Numbers',
  visualKey: 'irrational-proof',
  accent: '#F43F5E',
  whatIsIt:
    'Irrational numbers are numbers that CANNOT be written as a simple fraction p/q (with integers p, q and q ≠ 0). Their decimals go on forever without repeating.',
  whyWeUseIt:
    'Geometry produces irrational lengths everywhere — like the diagonal of a square (√2) or the circle ratio (π). We must prove mathematically why they can never fit into a fraction.',
  howItWorks:
    'We use Proof by Contradiction (smart detective logic): pretend the number IS rational (a/b in lowest terms, so a and b share no common factor). Follow correct algebra until you prove a and b DO share a factor — that breaks our assumption, so the number must be irrational!',
  dailyExample:
    'Imagine someone says "I didn’t eat the cake", yet you prove they had frosting on their hands. That impossible clash proves their first claim was false. Contradiction proofs work the exact same way!',
  keyFormula: '\\text{If prime } p \\mid a^2, \\text{ then } p \\mid a',
  pointsToRemember: [
    'Coprime integers a and b have HCF(a, b) = 1 (no common factor other than 1).',
    'Key Theorem: if a prime p divides a², then p also divides a.',
    '√2, √3, √5, √7 are irrational whenever the number inside isn’t a perfect square.',
    'Adding or multiplying a non-zero rational with an irrational always gives an irrational.',
    'Always end contradiction proofs clearly: "This contradicts our assumption…".',
  ],
};
