import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("card flex flex-col items-center gap-3 px-6 py-14 text-center", className)}>
      {icon && <div className="flex h-12 w-12 items-center justify-center rounded-full bg-line2 text-ink-faint">{icon}</div>}
      <div>
        <p className="font-display font-semibold text-ink">{title}</p>
        {description && <p className="mt-1 max-w-sm text-sm text-ink-soft">{description}</p>}
      </div>
      {action}
    </div>
  );
}
