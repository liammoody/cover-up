import { useCallback } from "react";
import { PuzzleData, PersistedPuzzleState, Medal } from "../lib/types";
import { usePuzzle } from "../hooks/usePuzzle";
import { LetterRow } from "./LetterRow";
import { GuessInput } from "./GuessInput";
import { HintBar } from "./HintBar";
import { ScoreBadge } from "./ScoreBadge";

interface PuzzleViewProps {
  puzzle: PuzzleData;
  dateStr: string;
  puzzleIndex: number;
  persisted: PersistedPuzzleState;
  onStateChange: (updated: PersistedPuzzleState) => void;
  onNext: () => void;
  isLast: boolean;
}

export function PuzzleView({
  puzzle,
  dateStr,
  puzzleIndex,
  persisted,
  onStateChange,
  onNext,
  isLast,
}: PuzzleViewProps) {
  const {
    state,
    slots,
    hiddenPositions,
    medal,
    canGuess,
    canHint,
    reveal,
    hintB,
    guess,
    forfeit,
  } = usePuzzle(puzzle, dateStr, puzzleIndex, persisted, onStateChange);

  const isDone = state.phase === "solved" || state.phase === "gave-up";
  const lastGuessWrong =
    state.guessHistory.length > 0 && state.phase === "playing";

  const hasUnrevealedBlanks = hiddenPositions.some(
    (p) => !state.revealedPositions.includes(p)
  );
  const hasFloatableLetters = hiddenPositions.some(
    (p) =>
      !state.revealedPositions.includes(p) &&
      !state.floatingLetters.includes(puzzle.answer[p])
  );

  const handleReveal = useCallback(
    (position: number) => {
      if (canHint || state.hintCount < 2) {
        reveal(position);
      }
    },
    [canHint, state.hintCount, reveal]
  );

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4">
      <h2 className="text-lg font-semibold text-muted">
        Puzzle {puzzleIndex + 1} of 3
        <span className="ml-2 text-sm font-normal">
          ({puzzle.length} letters)
        </span>
      </h2>

      <LetterRow
        slots={slots}
        answer={puzzle.answer}
        solved={isDone}
        onReveal={!isDone ? handleReveal : undefined}
      />

      {state.floatingLetters.length > 0 && !isDone && (
        <div className="text-center">
          <span className="text-sm text-muted">Hidden letter: </span>
          {state.floatingLetters.map((letter, i) => (
            <span
              key={i}
              className="ml-1 inline-block rounded bg-accent/20 px-2 py-0.5 text-lg font-bold text-accent"
            >
              {letter}
            </span>
          ))}
        </div>
      )}

      {isDone ? (
        <div className="flex flex-col items-center gap-4">
          {state.phase === "solved" && (
            <p className="text-lg font-semibold text-correct">Correct!</p>
          )}
          {state.phase === "gave-up" && (
            <p className="text-lg font-semibold text-muted">
              The word was{" "}
              <span className="text-white">{puzzle.answer}</span>
            </p>
          )}
          {medal && <ScoreBadge medal={medal} />}
          <button
            onClick={onNext}
            className="min-h-[48px] rounded-lg bg-accent px-8 py-3 font-semibold text-surface transition-opacity hover:opacity-90"
          >
            {isLast ? "View Summary" : "Next Puzzle"}
          </button>
        </div>
      ) : (
        <>
          <GuessInput
            wordLength={puzzle.length}
            disabled={!canGuess}
            onSubmit={guess}
            lastGuessWrong={lastGuessWrong}
          />
          <HintBar
            hintCount={state.hintCount}
            canHint={canHint}
            hasUnrevealedBlanks={hasUnrevealedBlanks}
            hasFloatableLetters={hasFloatableLetters}
            onHintB={hintB}
            onGiveUp={forfeit}
          />
        </>
      )}
    </div>
  );
}
