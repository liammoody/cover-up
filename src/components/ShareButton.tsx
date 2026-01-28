import { useState, useCallback } from "react";
import { Medal } from "../lib/types";
import { buildShareText, copyToClipboard } from "../lib/share";

interface ShareButtonProps {
  puzzleNumber: number;
  medals: [Medal, Medal, Medal];
}

export function ShareButton({ puzzleNumber, medals }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = useCallback(async () => {
    const text = buildShareText(puzzleNumber, medals);
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [puzzleNumber, medals]);

  return (
    <button
      onClick={handleShare}
      className="min-h-[48px] rounded-lg bg-accent px-8 py-3 font-semibold text-surface transition-opacity hover:opacity-90"
    >
      {copied ? "Copied!" : "Share Results"}
    </button>
  );
}
