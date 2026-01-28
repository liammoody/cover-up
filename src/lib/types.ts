// --- Puzzle Data (from JSON) ---

export interface PuzzleData {
  length: number;
  answer: string;
  visibleLetters: string[];
  hiddenCount: number;
}

export interface DailyPuzzleData {
  date: string;
  puzzleNumber: number;
  puzzles: [PuzzleData, PuzzleData, PuzzleData];
}

// --- Runtime State (per puzzle) ---

export type SlotState =
  | { kind: "visible"; letter: string }
  | { kind: "blank"; position: number }
  | { kind: "revealed"; letter: string; position: number };

export type HintType = "position" | "letter-only";

export interface HintRecord {
  type: HintType;
  letter: string;
  position: number;
}

export type PuzzlePhase = "playing" | "solved" | "gave-up";

export interface PuzzleState {
  phase: PuzzlePhase;
  hintsUsed: HintRecord[];
  revealedPositions: number[];
  floatingLetters: string[];
  guessHistory: string[];
  hintCount: number;
}

export type Medal = "gold" | "silver" | "bronze";

// --- Persisted State (localStorage) ---

export interface PersistedPuzzleState {
  solved: boolean;
  gaveUp: boolean;
  hintsUsed: number;
  revealedPositions: number[];
}

export interface DailyPersistedState {
  date: string;
  puzzles: [PersistedPuzzleState, PersistedPuzzleState, PersistedPuzzleState];
}
