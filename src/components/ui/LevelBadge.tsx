import type { LevelNumber } from "../../types";
import { levelTitle } from "../../utils/levels";
import { cn } from "../../utils/cn";

interface LevelBadgeProps {
  level: LevelNumber;
  size?: "sm" | "md";
  className?: string;
}

export function LevelBadge({ level, size = "md", className }: LevelBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-forest-500/20 bg-forest-50 font-semibold text-forest-600",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-forest-500" />
      Level {level} — {levelTitle(level)}
    </span>
  );
}
