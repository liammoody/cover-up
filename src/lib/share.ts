import { Medal } from "./types";

const medalEmoji: Record<Medal, string> = {
  gold: "\uD83E\uDD47",
  silver: "\uD83E\uDD48",
  bronze: "\uD83E\uDD49",
};

export function buildShareText(
  puzzleNumber: number,
  medals: [Medal, Medal, Medal]
): string {
  return [
    `Cover-Up #${puzzleNumber}`,
    `5${medalEmoji[medals[0]]} 6${medalEmoji[medals[1]]} 7${medalEmoji[medals[2]]}`,
  ].join("\n");
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }
}
