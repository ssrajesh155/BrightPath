/**
 * Shared BrightPath White + Emerald Green + Deep Teal design tokens.
 */
export const BRAND_COLORS = {
  white: '#FFFFFF',
  deepTeal: '#0F766E',
  emerald: '#10B981',
  mintWhite: '#ECFDF5',
  forestTeal: '#134E4A',
  slateGrey: '#64748B',
  mintBorder: '#D1FAE5',
};

export const PRIME_COLORS = {
  2: '#0F766E',   // Deep Teal
  3: '#10B981',   // Emerald Green
  5: '#0284C7',   // Studio Sky
  7: '#D97706',   // Warm Amber
  11: '#E11D48',  // Coral Rose
  13: '#0D9488',
  17: '#059669',
  19: '#134E4A',
  23: '#F59E0B',
};

export function getPrimeColor(prime) {
  return PRIME_COLORS[prime] || BRAND_COLORS.deepTeal;
}
