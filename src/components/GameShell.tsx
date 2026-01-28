import { useState, useEffect, useCallback } from "react";
import { DailyPuzzleData, Medal } from "../lib/types";
import { getTodayKey, loadDailyPuzzle } from "../lib/puzzle-loader";
import { getMedal, createInitialPuzzleState } from "../lib/game-logic";
import { useDailyState } from "../hooks/useDailyState";
import { useSwipe } from "../hooks/useSwipe";
import { PuzzleView } from "./PuzzleView";
import { PuzzleNav } from "./PuzzleNav";
import { SummaryScreen } from "./SummaryScreen";

export function GameShell() {
  const dateKey = getTodayKey();
  const [puzzleData, setPuzzleData] = useState<DailyPuzzleData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activePuzzle, setActivePuzzle] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const { state: dailyState, updatePuzzle } = useDailyState(dateKey);

  useEffect(() => {
    loadDailyPuzzle(dateKey).then((data) => {
      setPuzzleData(data);
      setLoading(false);

      if (data) {
        // Check if all puzzles already solved, show summary
        const allDone = dailyState.puzzles.every((p) => p.solved || p.gaveUp);
        if (allDone) {
          setShowSummary(true);
        } else {
          // Start at first unsolved puzzle
          const firstUnsolved = dailyState.puzzles.findIndex(
            (p) => !p.solved && !p.gaveUp
          );
          if (firstUnsolved !== -1) setActivePuzzle(firstUnsolved);
        }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateKey]);

  const medals: (Medal | null)[] = dailyState.puzzles.map((p) => {
    const st = createInitialPuzzleState(p);
    return getMedal(st);
  });

  const goNext = useCallback(() => {
    setActivePuzzle((current) => Math.min(current + 1, 2));
  }, []);

  const goPrev = useCallback(() => {
    setActivePuzzle((current) => Math.max(current - 1, 0));
  }, []);

  const swipeHandlers = useSwipe(goNext, goPrev);

  const handleNext = useCallback(() => {
    const nextUnsolved = dailyState.puzzles.findIndex(
      (p, i) => i > activePuzzle && !p.solved && !p.gaveUp
    );
    if (nextUnsolved !== -1) {
      setActivePuzzle(nextUnsolved);
    } else {
      setShowSummary(true);
    }
  }, [activePuzzle, dailyState.puzzles]);

  if (loading) {
    return (
      <main className="flex h-dvh items-center justify-center">
        <p className="text-muted">Loading...</p>
      </main>
    );
  }

  if (!puzzleData) {
    return (
      <main className="flex h-dvh flex-col items-center justify-center gap-4 px-4">
        <h1 className="text-2xl font-bold">Cover-Up</h1>
        <p className="text-muted text-center">No puzzle available for today. Check back tomorrow!</p>
      </main>
    );
  }

  if (showSummary) {
    return (
      <main className="flex h-dvh flex-col items-center justify-center">
        <SummaryScreen
          puzzleNumber={puzzleData.puzzleNumber}
          medals={medals as [Medal, Medal, Medal]}
          onBack={() => setShowSummary(false)}
        />
      </main>
    );
  }

  const puzzle = puzzleData.puzzles[activePuzzle];

  return (
    <main
      className="flex h-dvh flex-col items-center justify-between py-6"
      {...swipeHandlers}
    >
      <header className="text-center">
        <h1 className="text-xl font-bold tracking-tight">Cover-Up</h1>
        <p className="text-xs text-muted">#{puzzleData.puzzleNumber}</p>
      </header>

      <PuzzleView
        key={activePuzzle}
        puzzle={puzzle}
        dateStr={dateKey}
        puzzleIndex={activePuzzle}
        persisted={dailyState.puzzles[activePuzzle]}
        onStateChange={(updated) => updatePuzzle(activePuzzle, updated)}
        onNext={handleNext}
        isLast={activePuzzle === 2 || dailyState.puzzles.every((p, i) => i === activePuzzle || p.solved || p.gaveUp)}
      />

      <PuzzleNav
        activePuzzle={activePuzzle}
        medals={medals}
        onNavigate={setActivePuzzle}
      />
    </main>
  );
}
