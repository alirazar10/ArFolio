/**
 * Splits a whole number of minor units between weights so that the shares
 * always sum to the total. Every share is rounded down, then the leftover
 * units go to the largest remainders (ties to the earliest share).
 */
export function allocate(total: number, weights: number[]): number[] {
  const weightSum = weights.reduce((sum, weight) => sum + weight, 0);
  if (weightSum === 0) return weights.map(() => 0);

  const shares = weights.map((weight) => Math.floor((total * weight) / weightSum));
  const leftover = total - shares.reduce((sum, share) => sum + share, 0);

  weights
    .map((weight, index) => ({ index, remainder: (total * weight) % weightSum }))
    .sort((a, b) => b.remainder - a.remainder || a.index - b.index)
    .slice(0, leftover)
    .forEach(({ index }) => {
      shares[index] += 1;
    });

  return shares;
}

/** What you would collect if every share were rounded on its own. */
export function roundedSeparately(total: number, weights: number[]): number {
  const weightSum = weights.reduce((sum, weight) => sum + weight, 0);
  if (weightSum === 0) return 0;
  return weights.reduce(
    (sum, weight) => sum + Math.round((total * weight) / weightSum),
    0
  );
}
