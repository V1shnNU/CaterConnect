import { cn } from "../../utils/cn";

interface ChipProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Chip({ label, selected, onClick, className }: ChipProps) {
  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      onClick={onClick}
      type={onClick ? "button" : undefined}
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1.5 text-sm transition-colors",
        selected
          ? "border-forest-500 bg-forest-50 font-medium text-forest-600"
          : "border-line bg-white text-ink-soft",
        onClick && !selected && "hover:border-forest-500 hover:text-forest-500",
        className
      )}
    >
      {label}
    </Tag>
  );
}
