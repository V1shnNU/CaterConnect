import { Star } from "lucide-react";
import { cn } from "../../utils/cn";

interface RatingProps {
  value: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}

export function Rating({ value, size = 14, showValue = true, className }: RatingProps) {
  if (!value) {
    return <span className={cn("text-xs font-medium text-ink-faint", className)}>New</span>;
  }
  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      <Star size={size} className="fill-marigold-500 text-marigold-500" />
      <span className="text-sm font-semibold text-ink">{value.toFixed(1)}</span>
      {showValue && <span className="sr-only">out of 5</span>}
    </span>
  );
}
