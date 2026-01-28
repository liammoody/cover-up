import { SlotState } from "../lib/types";
import { LetterSlot } from "./LetterSlot";

interface LetterRowProps {
  slots: SlotState[];
  answer: string;
  solved: boolean;
  onReveal?: (position: number) => void;
}

export function LetterRow({ slots, answer, solved, onReveal }: LetterRowProps) {
  return (
    <div className="flex gap-2 justify-center">
      {slots.map((slot, i) => (
        <LetterSlot
          key={i}
          slot={slot}
          onReveal={onReveal}
          solved={solved}
          answerLetter={solved ? answer[i] : undefined}
        />
      ))}
    </div>
  );
}
