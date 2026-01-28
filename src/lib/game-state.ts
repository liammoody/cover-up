import { DailyPersistedState, PersistedPuzzleState } from "./types";

const STORAGE_KEY_PREFIX = "coverup-";

function storageKey(date: string): string {
  return `${STORAGE_KEY_PREFIX}${date}`;
}

const emptyPuzzle: PersistedPuzzleState = {
  solved: false,
  gaveUp: false,
  hintsUsed: 0,
  revealedPositions: [],
};

export function loadDailyState(date: string): DailyPersistedState {
  if (typeof window === "undefined") {
    return { date, puzzles: [{ ...emptyPuzzle }, { ...emptyPuzzle }, { ...emptyPuzzle }] };
  }
  try {
    const raw = localStorage.getItem(storageKey(date));
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore corrupt data
  }
  return { date, puzzles: [{ ...emptyPuzzle }, { ...emptyPuzzle }, { ...emptyPuzzle }] };
}

export function saveDailyState(state: DailyPersistedState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(storageKey(state.date), JSON.stringify(state));
}
