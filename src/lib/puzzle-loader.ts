import { DailyPuzzleData } from "./types";

export function getTodayKey(): string {
  return new Date().toISOString().split("T")[0];
}

export async function loadDailyPuzzle(
  dateKey?: string
): Promise<DailyPuzzleData | null> {
  const key = dateKey ?? getTodayKey();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  try {
    const res = await fetch(`${basePath}/puzzles/${key}.json`);
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
