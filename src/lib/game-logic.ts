import { PuzzleState, PuzzleData, HintType, Medal, SlotState, PersistedPuzzleState } from "./types";

export function createInitialPuzzleState(persisted?: PersistedPuzzleState): PuzzleState {
  if (persisted?.solved) {
    return {
      phase: "solved",
      hintsUsed: [],
      revealedPositions: persisted.revealedPositions,
      floatingLetters: [],
      guessHistory: [],
      hintCount: persisted.hintsUsed,
    };
  }
  if (persisted?.gaveUp) {
    return {
      phase: "gave-up",
      hintsUsed: [],
      revealedPositions: persisted.revealedPositions,
      floatingLetters: [],
      guessHistory: [],
      hintCount: persisted.hintsUsed,
    };
  }
  return {
    phase: "playing",
    hintsUsed: [],
    revealedPositions: persisted?.revealedPositions ?? [],
    floatingLetters: [],
    guessHistory: [],
    hintCount: persisted?.hintsUsed ?? 0,
  };
}

export function getHiddenPositions(puzzle: PuzzleData): number[] {
  const answer = puzzle.answer.split("");
  const visible = [...puzzle.visibleLetters];
  const hidden: number[] = [];

  for (let i = 0; i < answer.length; i++) {
    const idx = visible.indexOf(answer[i]);
    if (idx !== -1) {
      visible.splice(idx, 1);
    } else {
      hidden.push(i);
    }
  }
  return hidden;
}

export function buildSlots(
  puzzle: PuzzleData,
  state: PuzzleState,
  scrambledVisible: string[],
  hiddenPositions: number[]
): SlotState[] {
  const answer = puzzle.answer.split("");
  const slots: SlotState[] = [];
  let visibleIdx = 0;

  for (let i = 0; i < answer.length; i++) {
    if (hiddenPositions.includes(i)) {
      if (state.revealedPositions.includes(i)) {
        slots.push({ kind: "revealed", letter: answer[i], position: i });
      } else {
        slots.push({ kind: "blank", position: i });
      }
    } else {
      slots.push({ kind: "visible", letter: scrambledVisible[visibleIdx++] });
    }
  }
  return slots;
}

export function canGuess(state: PuzzleState): boolean {
  return state.phase === "playing";
}

export function canUseHint(state: PuzzleState): boolean {
  return state.phase === "playing" && state.hintCount < 2;
}

export function revealPosition(
  state: PuzzleState,
  position: number,
  puzzle: PuzzleData
): PuzzleState {
  if (state.phase !== "playing") return state;
  if (state.revealedPositions.includes(position)) return state;

  return {
    ...state,
    revealedPositions: [...state.revealedPositions, position],
    hintsUsed: [
      ...state.hintsUsed,
      { type: "position" as HintType, letter: puzzle.answer[position], position },
    ],
    hintCount: state.hintCount + 1,
  };
}

export function useHintB(
  state: PuzzleState,
  puzzle: PuzzleData,
  hiddenPositions: number[]
): PuzzleState {
  if (state.phase !== "playing" || state.hintCount >= 2) return state;

  const unrevealed = hiddenPositions.find(
    (p) =>
      !state.revealedPositions.includes(p) &&
      !state.floatingLetters.includes(puzzle.answer[p])
  );
  if (unrevealed === undefined) return state;

  const letter = puzzle.answer[unrevealed];
  return {
    ...state,
    floatingLetters: [...state.floatingLetters, letter],
    hintsUsed: [
      ...state.hintsUsed,
      { type: "letter-only" as HintType, letter, position: unrevealed },
    ],
    hintCount: state.hintCount + 1,
  };
}

export function submitGuess(
  state: PuzzleState,
  guess: string,
  answer: string
): PuzzleState {
  if (state.phase !== "playing") return state;

  if (guess.toUpperCase() === answer.toUpperCase()) {
    return { ...state, phase: "solved" };
  }
  return { ...state, guessHistory: [...state.guessHistory, guess.toUpperCase()] };
}

export function giveUp(state: PuzzleState): PuzzleState {
  return { ...state, phase: "gave-up", hintCount: 2 };
}

export function getMedal(state: PuzzleState): Medal | null {
  if (state.phase === "gave-up") return "bronze";
  if (state.phase !== "solved") return null;
  if (state.hintCount === 0) return "gold";
  if (state.hintCount === 1) return "silver";
  return "bronze";
}
