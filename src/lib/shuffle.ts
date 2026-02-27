/**
 * Fisher-Yates (Knuth) shuffle using crypto.getRandomValues()
 * for cryptographically secure randomness.
 */
export function fisherYatesShuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  const randomValues = new Uint32Array(shuffled.length);
  crypto.getRandomValues(randomValues);

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = randomValues[i] % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

/**
 * Determine card orientation (upright/reversed) using crypto randomness.
 * Returns true for reversed (~50% chance).
 */
export function isReversed(): boolean {
  const arr = new Uint8Array(1);
  crypto.getRandomValues(arr);
  return arr[0] < 128;
}
