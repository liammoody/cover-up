import { useState, useCallback } from "react";
import { DailyPersistedState, PersistedPuzzleState } from "../lib/types";
import { loadDailyState, saveDailyState } from "../lib/game-state";

export function useDailyState(dateKey: string) {
  const [state, setState] = useState<DailyPersistedState>(() =>
    loadDailyState(dateKey)
  );

  const updatePuzzle = useCallback(
    (puzzleIndex: number, updated: PersistedPuzzleState) => {
      setState((prev) => {
        const next = { ...prev, puzzles: [...prev.puzzles] as DailyPersistedState["puzzles"] };
        next.puzzles[puzzleIndex] = updated;
        saveDailyState(next);
        return next;
      });
    },
    []
  );

  return { state, updatePuzzle };
}
