import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

type BadgeTone = "neutral" | "success" | "warning" | "danger" | "info";

const toneClass: Record<BadgeTone, string> = {
  neutral: "bg-line2 text-ink-soft",
  success: "bg-forest-50 text-forest-600",
  warning: "bg-marigold-50 text-marigold-600",
  danger: "bg-rose-500/10 text-rose-500",
  info: "bg-sky-50 text-sky-700",
};

export function Badge({ tone = "neutral", children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold", toneClass[tone], className)}>
      {children}
    </span>
  );
}
