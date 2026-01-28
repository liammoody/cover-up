import { Medal } from "../lib/types";
import { ScoreBadge } from "./ScoreBadge";
import { ShareButton } from "./ShareButton";

interface SummaryScreenProps {
  puzzleNumber: number;
  medals: [Medal, Medal, Medal];
  onBack: () => void;
}

const puzzleLengths = [5, 6, 7];

export function SummaryScreen({ puzzleNumber, medals, onBack }: SummaryScreenProps) {
  return (
    <div className="flex flex-col items-center gap-8 px-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Cover-Up</h1>
        <p className="text-muted">#{puzzleNumber}</p>
      </div>

      <div className="flex flex-col gap-4">
        {medals.map((medal, i) => (
          <div key={i} className="flex items-center gap-4">
            <span className="w-8 text-right text-lg font-bold text-muted">
              {puzzleLengths[i]}
            </span>
            <ScoreBadge medal={medal} />
          </div>
        ))}
      </div>

      <ShareButton puzzleNumber={puzzleNumber} medals={medals} />

      <button
        onClick={onBack}
        className="text-sm text-muted underline-offset-2 hover:underline"
      >
        Back to puzzles
      </button>
    </div>
  );
}
