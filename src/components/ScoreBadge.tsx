import { Medal } from "../lib/types";

const medalConfig: Record<Medal, { emoji: string; label: string; color: string }> = {
  gold: { emoji: "\uD83E\uDD47", label: "Gold", color: "text-accent" },
  silver: { emoji: "\uD83E\uDD48", label: "Silver", color: "text-silver" },
  bronze: { emoji: "\uD83E\uDD49", label: "Bronze", color: "text-bronze" },
};

interface ScoreBadgeProps {
  medal: Medal;
  showLabel?: boolean;
}

export function ScoreBadge({ medal, showLabel = true }: ScoreBadgeProps) {
  const config = medalConfig[medal];
  return (
    <div className="flex items-center gap-2">
      <span className="text-2xl">{config.emoji}</span>
      {showLabel && (
        <span className={`text-sm font-semibold ${config.color}`}>
          {config.label}
        </span>
      )}
    </div>
  );
}
