import { useState, useCallback, useMemo } from "react";
import { PuzzleData, PuzzleState, PersistedPuzzleState } from "../lib/types";
import * as logic from "../lib/game-logic";
import { scrambleVisibleLetters } from "../lib/scramble";

export function usePuzzle(
  puzzle: PuzzleData,
  dateStr: string,
  puzzleIndex: number,
  persisted: PersistedPuzzleState,
  onStateChange: (updated: PersistedPuzzleState) => void
) {
  const [state, setStateRaw] = useState<PuzzleState>(() =>
    logic.createInitialPuzzleState(persisted)
  );

  const hiddenPositions = useMemo(() => logic.getHiddenPositions(puzzle), [puzzle]);
  const scrambled = useMemo(
    () => scrambleVisibleLetters(puzzle.visibleLetters, dateStr, puzzleIndex),
    [puzzle.visibleLetters, dateStr, puzzleIndex]
  );
  const slots = useMemo(
    () => logic.buildSlots(puzzle, state, scrambled, hiddenPositions),
    [puzzle, state, scrambled, hiddenPositions]
  );

  const update = useCallback(
    (next: PuzzleState) => {
      setStateRaw(next);
      onStateChange({
        solved: next.phase === "solved",
        gaveUp: next.phase === "gave-up",
        hintsUsed: next.hintCount,
        revealedPositions: next.revealedPositions,
      });
    },
    [onStateChange]
  );

  const reveal = useCallback(
    (position: number) => {
      setStateRaw((prev) => {
        const next = logic.revealPosition(prev, position, puzzle);
        if (next !== prev) {
          onStateChange({
            solved: next.phase === "solved",
            gaveUp: next.phase === "gave-up",
            hintsUsed: next.hintCount,
            revealedPositions: next.revealedPositions,
          });
        }
        return next;
      });
    },
    [puzzle, onStateChange]
  );

  const hintB = useCallback(() => {
    setStateRaw((prev) => {
      const next = logic.useHintB(prev, puzzle, hiddenPositions);
      if (next !== prev) {
        onStateChange({
          solved: next.phase === "solved",
          gaveUp: next.phase === "gave-up",
          hintsUsed: next.hintCount,
          revealedPositions: next.revealedPositions,
        });
      }
      return next;
    });
  }, [puzzle, hiddenPositions, onStateChange]);

  const guess = useCallback(
    (word: string) => {
      setStateRaw((prev) => {
        const next = logic.submitGuess(prev, word, puzzle.answer);
        if (next !== prev) {
          onStateChange({
            solved: next.phase === "solved",
            gaveUp: next.phase === "gave-up",
            hintsUsed: next.hintCount,
            revealedPositions: next.revealedPositions,
          });
        }
        return next;
      });
    },
    [puzzle.answer, onStateChange]
  );

  const forfeit = useCallback(() => {
    const next = logic.giveUp(state);
    update(next);
  }, [state, update]);

  return {
    state,
    slots,
    hiddenPositions,
    medal: logic.getMedal(state),
    canGuess: logic.canGuess(state),
    canHint: logic.canUseHint(state),
    reveal,
    hintB,
    guess,
    forfeit,
  };
}
