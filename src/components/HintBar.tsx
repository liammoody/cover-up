import { useState } from "react";

interface HintBarProps {
  hintCount: number;
  canHint: boolean;
  hasUnrevealedBlanks: boolean;
  hasFloatableLetters: boolean;
  onHintB: () => void;
  onGiveUp: () => void;
}

export function HintBar({
  hintCount,
  canHint,
  hasUnrevealedBlanks,
  hasFloatableLetters,
  onHintB,
  onGiveUp,
}: HintBarProps) {
  const [confirmGiveUp, setConfirmGiveUp] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-4">
        <span className="text-sm text-muted">
          Hints: {hintCount}/2
        </span>
        {canHint && hasFloatableLetters && (
          <button
            onClick={onHintB}
            className="min-h-[48px] rounded-lg border border-muted/30 px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-white"
          >
            Show a Letter
          </button>
        )}
      </div>
      {hasUnrevealedBlanks && (
        <p className="text-xs text-muted">Tap a blank tile to reveal it</p>
      )}
      <div className="mt-2">
        {!confirmGiveUp ? (
          <button
            onClick={() => setConfirmGiveUp(true)}
            className="text-sm text-muted/60 underline-offset-2 hover:underline"
          >
            Give up
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted">Reveal the answer?</span>
            <button
              onClick={onGiveUp}
              className="rounded bg-red-900/50 px-3 py-1 text-sm text-red-300 hover:bg-red-900/70"
            >
              Yes
            </button>
            <button
              onClick={() => setConfirmGiveUp(false)}
              className="rounded px-3 py-1 text-sm text-muted hover:text-white"
            >
              No
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
