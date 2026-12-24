/**
 * Pure mathematical verification helpers used across lessons, exercises, and tests.
 * Ensures every displayed factorisation, HCF, LCM, and decimal classification is verified.
 */

export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const r = x % y;
    x = y;
    y = r;
  }
  return x;
}

export function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(Math.trunc(a * b)) / gcd(a, b);
}

export function primeFactorize(n) {
  let num = Math.abs(Math.trunc(n));
  const factors = {};
  let d = 2;
  while (d * d <= num) {
    while (num % d === 0) {
      factors[d] = (factors[d] || 0) + 1;
      num /= d;
    }
    d = d === 2 ? 3 : d + 2;
  }
  if (num > 1) {
    factors[num] = (factors[num] || 0) + 1;
  }
  return factors;
}

export function euclidSteps(a, b) {
  let dividend = Math.max(Math.abs(Math.trunc(a)), Math.abs(Math.trunc(b)));
  let divisor = Math.min(Math.abs(Math.trunc(a)), Math.abs(Math.trunc(b)));
  const steps = [];
  while (divisor !== 0) {
    const quotient = Math.floor(dividend / divisor);
    const remainder = dividend % divisor;
    steps.push({ dividend, divisor, quotient, remainder });
    dividend = divisor;
    divisor = remainder;
  }
  return { hcf: dividend, steps };
}

export function isTerminatingDecimal(numerator, denominator) {
  const g = gcd(numerator, denominator);
  const reducedDen = Math.abs(denominator) / g;
  const factors = primeFactorize(reducedDen);
  return Object.keys(factors).every((p) => Number(p) === 2 || Number(p) === 5);
}
