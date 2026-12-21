import { cn } from "../../utils/cn";

interface ProgressBarProps {
  progress: number; // 0-1
  className?: string;
  trackClassName?: string;
  barClassName?: string;
}

export function ProgressBar({ progress, className, trackClassName, barClassName }: ProgressBarProps) {
  const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-line2", trackClassName, className)} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div
        className={cn("h-full rounded-full bg-forest-500 transition-[width] duration-700 ease-out", barClassName)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
