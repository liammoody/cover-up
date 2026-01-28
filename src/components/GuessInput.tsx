import { useState, useCallback, useEffect } from "react";
import clsx from "clsx";

interface GuessInputProps {
  wordLength: number;
  disabled: boolean;
  onSubmit: (guess: string) => void;
  lastGuessWrong: boolean;
}

export function GuessInput({ wordLength, disabled, onSubmit, lastGuessWrong }: GuessInputProps) {
  const [value, setValue] = useState("");
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    if (lastGuessWrong) {
      setShaking(true);
      const timer = setTimeout(() => {
        setShaking(false);
        setValue("");
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [lastGuessWrong]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (value.trim().length > 0 && !disabled) {
        onSubmit(value.trim());
      }
    },
    [value, disabled, onSubmit]
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3 w-full max-w-xs">
      <div className={clsx("w-full", shaking && "animate-shake")}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value.toUpperCase())}
          maxLength={wordLength}
          disabled={disabled}
          placeholder="Type your guess"
          autoCapitalize="characters"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="w-full rounded-lg bg-surface-raised px-4 py-3 text-center text-xl font-bold uppercase tracking-widest text-white placeholder:text-muted placeholder:text-sm placeholder:font-normal placeholder:normal-case placeholder:tracking-normal focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50"
        />
      </div>
      <button
        type="submit"
        disabled={disabled || value.trim().length === 0}
        className="min-h-[48px] rounded-lg bg-accent px-8 py-3 font-semibold text-surface transition-opacity hover:opacity-90 disabled:opacity-30"
      >
        Guess
      </button>
    </form>
  );
}
