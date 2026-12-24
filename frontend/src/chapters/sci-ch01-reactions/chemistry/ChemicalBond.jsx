import { Bond3D } from './ChemistryPrimitives';

/**
 * Reusable ChemicalBond component for single & double covalent/ionic representations.
 */
export function ChemicalBond({ start = [0, 0, 0], end = [1, 0, 0], double = false, color = '#64748B' }) {
  return <Bond3D start={start} end={end} double={double} color={color} />;
}
