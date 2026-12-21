import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { useCountUp } from "../../hooks/useCountUp";

interface StatTileProps {
  label: string;
  value: number | string;
  suffix?: string;
  prefix?: string;
  icon?: ReactNode;
  hint?: string;
  animate?: boolean;
  className?: string;
}

export function StatTile({ label, value, suffix, prefix, icon, hint, animate = true, className }: StatTileProps) {
  const numeric = typeof value === "number";
  const counted = useCountUp(numeric ? (value as number) : 0, animate && numeric);
  const display = numeric ? counted.toLocaleString("en-IN") : value;

  return (
    <div className={cn("card p-4 sm:p-5", className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-ink-soft">{label}</p>
        {icon && <span className="text-ink-faint">{icon}</span>}
      </div>
      <p className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
        {prefix}{display}{suffix}
      </p>
      {hint && <p className="mt-1 text-xs text-ink-faint">{hint}</p>}
    </div>
  );
}
