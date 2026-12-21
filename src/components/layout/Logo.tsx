import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

export function Logo({ className, to = "/" }: { className?: string; to?: string }) {
  return (
    <Link to={to} className={cn("inline-flex items-center gap-2", className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-forest-500">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path d="M8 21c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#FAFAF7" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="16" cy="8.5" r="2.2" fill="#C08A2E" />
        </svg>
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight text-ink">CaterConnect</span>
    </Link>
  );
}
