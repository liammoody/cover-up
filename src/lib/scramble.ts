/**
 * Deterministic letter scrambling using a seeded PRNG.
 * Same date + puzzle index always produces the same scramble.
 */

function seededRandom(seed: number): () => number {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function dateToSeed(dateStr: string, puzzleIndex: number): number {
  let hash = puzzleIndex;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) | 0;
  }
  return hash;
}

export function scrambleVisibleLetters(
  visibleLetters: string[],
  dateStr: string,
  puzzleIndex: number
): string[] {
  const letters = [...visibleLetters];
  const rng = seededRandom(dateToSeed(dateStr, puzzleIndex));
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  return letters;
}
