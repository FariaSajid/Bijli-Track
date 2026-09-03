import type { TariffSlab } from "./types";

// ============================================================================
// How Pakistani domestic electricity billing actually works (for unprotected
// consumers): unlike income tax, it is NOT charged progressively per slab.
// Whichever slab your TOTAL monthly units fall into, your ENTIRE month is
// billed at that slab's rate — not just the units above the previous
// threshold. Crossing from 200 to 201 units doesn't just cost you 1 unit
// more, it reprices all 201 units at the higher rate. This is the single
// most useful thing this app can warn a user about.
// ============================================================================

export function getCurrentSlab(
  unitsUsed: number,
  slabs: TariffSlab[]
): TariffSlab | null {
  return (
    slabs.find((s) => unitsUsed >= s.minUnits && unitsUsed <= s.maxUnits) ??
    null
  );
}

export function estimateBill(unitsUsed: number, slabs: TariffSlab[]): number {
  if (unitsUsed <= 0) return 0;
  const slab = getCurrentSlab(unitsUsed, slabs);
  if (!slab) return 0;
  return Math.round(unitsUsed * slab.ratePerUnit);
}

/**
 * Energy cost + fixed monthly charges — closer to the real "payable"
 * amount than energy alone, though still excludes GST/ED/TV-fee/FPA (see
 * data/config.ts comments for why those aren't modeled).
 */
export function estimateTotalBill(
  unitsUsed: number,
  slabs: TariffSlab[],
  fixedCharges: number
): number {
  if (unitsUsed <= 0) return 0;
  return estimateBill(unitsUsed, slabs) + fixedCharges;
}

/**
 * How many more units until the NEXT slab boundary, and how much extra the
 * whole bill would jump by if they cross it. Returns null if already in the
 * top slab (no next boundary).
 */
export function getNextSlabWarning(
  unitsUsed: number,
  slabs: TariffSlab[],
  fixedCharges: number
): { unitsUntilNext: number; currentBill: number; billAfterCrossing: number } | null {
  const currentSlab = getCurrentSlab(unitsUsed, slabs);
  if (!currentSlab || currentSlab.maxUnits === Infinity) return null;

  const sortedSlabs = [...slabs].sort((a, b) => a.minUnits - b.minUnits);
  const currentIndex = sortedSlabs.findIndex((s) => s === currentSlab);
  const nextSlab = sortedSlabs[currentIndex + 1];
  if (!nextSlab) return null;

  const unitsUntilNext = currentSlab.maxUnits + 1 - unitsUsed;
  const currentBill = estimateTotalBill(unitsUsed, slabs, fixedCharges);
  const billAfterCrossing = estimateTotalBill(currentSlab.maxUnits + 1, slabs, fixedCharges);

  return { unitsUntilNext, currentBill, billAfterCrossing };
}

export function formatPKR(amount: number): string {
  return `Rs ${amount.toLocaleString("en-PK")}`;
}