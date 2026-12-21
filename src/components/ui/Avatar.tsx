import { initials } from "../../utils/format";
import { cn } from "../../utils/cn";

const PALETTE = ["bg-forest-500", "bg-marigold-500", "bg-rose-500", "bg-forest-600", "bg-marigold-600"];

function colorFor(name: string): string {
  const sum = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return PALETTE[sum % PALETTE.length];
}

export function Avatar({ name, size = 40, className }: { name: string; size?: number; className?: string }) {
  return (
    <div
      className={cn("flex shrink-0 items-center justify-center rounded-full font-display font-bold text-white", colorFor(name), className)}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials(name) || "?"}
    </div>
  );
}
