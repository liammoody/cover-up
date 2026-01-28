import { useState, useEffect } from "react";
import clsx from "clsx";
import { SlotState } from "../lib/types";

interface LetterSlotProps {
  slot: SlotState;
  onReveal?: (position: number) => void;
  solved: boolean;
  answerLetter?: string;
}

export function LetterSlot({ slot, onReveal, solved, answerLetter }: LetterSlotProps) {
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (slot.kind === "revealed") {
      setFlipping(true);
      const timer = setTimeout(() => setFlipping(false), 400);
      return () => clearTimeout(timer);
    }
  }, [slot.kind]);

  if (solved && answerLetter) {
    return (
      <div className="flex h-14 w-12 items-center justify-center rounded-lg bg-correct text-2xl font-bold sm:h-16 sm:w-14">
        {answerLetter}
      </div>
    );
  }

  if (slot.kind === "visible") {
    return (
      <div className="flex h-14 w-12 items-center justify-center rounded-lg bg-surface-raised text-2xl font-bold sm:h-16 sm:w-14">
        {slot.letter}
      </div>
    );
  }

  if (slot.kind === "revealed") {
    return (
      <div
        className={clsx(
          "flex h-14 w-12 items-center justify-center rounded-lg bg-correct text-2xl font-bold sm:h-16 sm:w-14",
          flipping && "animate-flip"
        )}
      >
        {slot.letter}
      </div>
    );
  }

  // blank
  return (
    <button
      onClick={() => onReveal?.(slot.position)}
      className="flex h-14 w-12 items-center justify-center rounded-lg border-2 border-dashed border-blank bg-surface text-2xl font-bold transition-colors hover:border-accent sm:h-16 sm:w-14"
      aria-label="Reveal this letter"
    >
      &nbsp;
    </button>
  );
}
