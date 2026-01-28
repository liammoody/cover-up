import clsx from "clsx";
import { Medal } from "../lib/types";

interface PuzzleNavProps {
  activePuzzle: number;
  medals: (Medal | null)[];
  onNavigate: (index: number) => void;
}

const medalColors: Record<Medal, string> = {
  gold: "bg-accent",
  silver: "bg-silver",
  bronze: "bg-bronze",
};

export function PuzzleNav({ activePuzzle, medals, onNavigate }: PuzzleNavProps) {
  return (
    <div className="flex items-center justify-center gap-4">
      {medals.map((medal, i) => (
        <button
          key={i}
          onClick={() => onNavigate(i)}
          className={clsx(
            "h-3 w-3 rounded-full transition-all",
            i === activePuzzle && "scale-125 ring-2 ring-white/30",
            medal
              ? medalColors[medal]
              : i === activePuzzle
                ? "bg-white"
                : "bg-muted/40"
          )}
          aria-label={`Puzzle ${i + 1}`}
        />
      ))}
    </div>
  );
}
